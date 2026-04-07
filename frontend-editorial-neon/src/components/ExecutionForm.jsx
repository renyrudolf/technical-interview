import { useMemo, useState } from 'react';
import { Rocket, SendHorizonal } from 'lucide-react';
import GlassCard from './GlassCard';

const initialForm = {
  type: 'transform',
  text: 'Hello neon world',
  name: 'Renata',
  email: 'renata@example.com',
  metadata: '{\n  "priority": "high"\n}',
  resourceId: 'resource-42',
  delayMs: 2500
};

export default function ExecutionForm({ onCreate, isSubmitting }) {
  const [form, setForm] = useState(initialForm);
  const [localError, setLocalError] = useState('');

  const previewPayload = useMemo(() => {
    if (form.type === 'transform') {
      return { type: 'transform', payload: { text: form.text } };
    }

    if (form.type === 'validate') {
      let metadata;
      if (form.metadata.trim()) {
        try {
          metadata = JSON.parse(form.metadata);
        } catch {
          metadata = 'Invalid JSON';
        }
      }

      return {
        type: 'validate',
        payload: {
          name: form.name || undefined,
          email: form.email || undefined,
          metadata
        }
      };
    }

    return {
      type: 'external-call',
      payload: {
        resourceId: form.resourceId,
        delayMs: Number(form.delayMs)
      }
    };
  }, [form]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLocalError('');

    try {
      let payload;

      if (form.type === 'transform') {
        payload = { type: 'transform', payload: { text: form.text.trim() } };
      } else if (form.type === 'validate') {
        let metadata;
        if (form.metadata.trim()) {
          metadata = JSON.parse(form.metadata);
        }

        payload = {
          type: 'validate',
          payload: {
            ...(form.name.trim() ? { name: form.name.trim() } : {}),
            ...(form.email.trim() ? { email: form.email.trim() } : {}),
            ...(metadata ? { metadata } : {})
          }
        };
      } else {
        payload = {
          type: 'external-call',
          payload: {
            resourceId: form.resourceId.trim(),
            delayMs: Number(form.delayMs)
          }
        };
      }

      await onCreate(payload);
    } catch (error) {
      setLocalError(error.message || 'Unable to submit execution');
    }
  }

  return (
    <GlassCard className="panel-stack">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Launch a flow</p>
          <h2>Create process execution</h2>
        </div>
        <div className="icon-burst">
          <Rocket size={18} />
        </div>
      </div>

      <form className="execution-form" onSubmit={handleSubmit}>
        <div className="field-grid two-col">
          <label className="field-block">
            <span>Execution type</span>
            <select name="type" value={form.type} onChange={updateField}>
              <option value="transform">Transform</option>
              <option value="validate">Validate</option>
              <option value="external-call">External Call</option>
            </select>
          </label>
        </div>

        {form.type === 'transform' && (
          <label className="field-block">
            <span>Text to transform</span>
            <textarea
              name="text"
              rows="5"
              value={form.text}
              onChange={updateField}
              placeholder="Type text that Node-RED will transform"
              required
            />
          </label>
        )}

        {form.type === 'validate' && (
          <div className="field-grid two-col">
            <label className="field-block">
              <span>Name</span>
              <input name="name" value={form.name} onChange={updateField} placeholder="Name" />
            </label>
            <label className="field-block">
              <span>Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="name@example.com"
              />
            </label>
            <label className="field-block field-span">
              <span>Metadata JSON</span>
              <textarea
                name="metadata"
                rows="5"
                value={form.metadata}
                onChange={updateField}
                placeholder="Optional JSON metadata"
              />
            </label>
          </div>
        )}

        {form.type === 'external-call' && (
          <div className="field-grid two-col">
            <label className="field-block">
              <span>Resource ID</span>
              <input
                name="resourceId"
                value={form.resourceId}
                onChange={updateField}
                placeholder="resource-42"
                required
              />
            </label>
            <label className="field-block">
              <span>Delay (ms)</span>
              <input
                name="delayMs"
                type="number"
                min="500"
                max="10000"
                step="100"
                value={form.delayMs}
                onChange={updateField}
                required
              />
            </label>
          </div>
        )}

        <div className="preview-panel">
          <div>
            <p className="eyebrow">Live request preview</p>
            <h3>Payload that will be sent to the backend</h3>
          </div>
          <pre>{JSON.stringify(previewPayload, null, 2)}</pre>
        </div>

        {localError ? <p className="inline-error">{localError}</p> : null}

        <button className="primary-button" type="submit" disabled={isSubmitting}>
          <SendHorizonal size={16} />
          {isSubmitting ? 'Submitting…' : 'Launch execution'}
        </button>
      </form>
    </GlassCard>
  );
}
