'use client';

import { useCallback, useState } from 'react';
import { COOPERATION_TYPES } from '@/data/releases';
import { SITE_CONFIG } from '@/config/site';

export function CooperationForm({ lang }: { lang: 'zh' | 'en' }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [typeValue, setTypeValue] = useState('');

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const typeLabel =
        COOPERATION_TYPES.find((t) => t.value === typeValue)?.[lang === 'zh' ? 'labelZh' : 'labelEn'] || typeValue;
      const subject = encodeURIComponent(
        lang === 'zh' ? `【欧玛奇合作】${typeLabel} - ${email}` : `[Omach] ${typeLabel} - ${email}`
      );
      const body = encodeURIComponent(
        (lang === 'zh' ? '合作类型：' : 'Type: ') +
          typeLabel +
          '\n\n' +
          (lang === 'zh' ? '留言内容：\n' : 'Message:\n') +
          message
      );
      window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    },
    [email, message, typeValue, lang]
  );

  const isZh = lang === 'zh';

  return (
    <section className="rounded-xl border border-omach-border bg-omach-panel p-6 md:p-8">
      <h2 className="mb-1 text-lg font-medium tracking-wide text-omach-accent">
        {isZh ? '授权与商务合作' : 'Licensing & Business'}
      </h2>
      <p className="mb-6 text-sm text-omach-muted">
        {isZh
          ? '如需演出预订、品牌合作、发行授权等，请填写下方信息后发送邮件与我们联系。'
          : 'For booking, brand collaboration, licensing or other inquiries, fill below and send email.'}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="coop-email" className="mb-1 block text-xs font-medium text-omach-muted">
            {isZh ? '您的邮箱' : 'Your email'}
          </label>
          <input
            id="coop-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={isZh ? 'your@email.com' : 'your@email.com'}
            className="w-full rounded border border-omach-border bg-black/40 px-3 py-2 text-omach-accent placeholder:text-omach-muted focus:border-omach-muted focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="coop-type" className="mb-1 block text-xs font-medium text-omach-muted">
            {isZh ? '合作类型' : 'Type of cooperation'}
          </label>
          <select
            id="coop-type"
            value={typeValue}
            onChange={(e) => setTypeValue(e.target.value)}
            required
            className="w-full rounded border border-omach-border bg-black/40 px-3 py-2 text-omach-accent focus:border-omach-muted focus:outline-none"
          >
            <option value="">{isZh ? '请选择' : 'Select'}</option>
            {COOPERATION_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {isZh ? t.labelZh : t.labelEn}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="coop-message" className="mb-1 block text-xs font-medium text-omach-muted">
            {isZh ? '留言内容' : 'Message'}
          </label>
          <textarea
            id="coop-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
            placeholder={
              isZh
                ? '请简述合作意向、项目概况或咨询内容…'
                : 'Describe your inquiry, project or collaboration idea…'
            }
            className="w-full resize-y rounded border border-omach-border bg-black/40 px-3 py-2 text-omach-accent placeholder:text-omach-muted focus:border-omach-muted focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded border border-omach-border bg-omach-accent py-2.5 text-sm font-medium text-omach-black transition hover:bg-white"
        >
          {isZh ? '发送邮件' : 'Send email'}
        </button>
      </form>
      <p className="mt-3 text-xs text-omach-muted">
        {isZh ? '将打开您的邮件客户端，收件人：' : 'Opens your mail client. To: '}
        <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-omach-accent underline">
          {SITE_CONFIG.contactEmail}
        </a>
      </p>
    </section>
  );
}
