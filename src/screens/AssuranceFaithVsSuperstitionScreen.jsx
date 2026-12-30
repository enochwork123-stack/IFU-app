import { useState } from 'react';
import { Icon } from '../components/Icon';
import { JourneyPager } from '../components/JourneyPager';
import { PageHeader } from '../components/PageHeader';
import { assetPath } from '../utils/assets';

const NOTEBOOKLM_URL =
  'https://notebooklm.google.com/notebook/6af73b27-1464-4ba9-9044-566b48e4142d';

const exampleQuestions = [
  '聖經中的預言是如何精確應驗的？',
  '為什麼相信耶穌是神？',
  '關於耶穌基督的彌賽亞預言，有哪些最具代表性的例子？',
];

function StepSection({ number, title, children }) {
  return (
    <section className="rounded-[2rem] border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
      <div className="flex items-center gap-3 text-secondary">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-fixed font-body text-sm font-extrabold text-on-secondary-fixed">
          {number}
        </span>
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          STEP {number}
        </p>
      </div>
      <h2 className="mt-4 font-headline text-[1.55rem] leading-tight text-primary">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[1.02rem] leading-8 text-on-surface-variant">
        {children}
      </div>
    </section>
  );
}

function ExampleQuestionCard({ question }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(question);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <article className="flex flex-col gap-3 rounded-[1.45rem] border border-outline-variant/30 bg-surface-container-low p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-headline text-[1.1rem] leading-7 text-primary break-words">
        {question}
      </p>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-outline-variant/60 bg-surface-container-lowest px-4 py-2 text-xs font-bold text-primary transition hover:border-secondary/50 hover:bg-secondary-fixed/30 active:scale-95 cursor-pointer sm:self-center"
      >
        <Icon
          name={copied ? 'check' : 'content_copy'}
          className="text-[15px] text-secondary"
        />
        {copied ? '已複製提問' : '複製提問'}
      </button>
    </article>
  );
}

export function AssuranceFaithVsSuperstitionScreen() {
  return (
    <>
      <PageHeader title="確信 vs 迷信" backTo="/journey/salvation-assurance" />

      <main className="px-6 pb-36 pt-8">
        <section className="rounded-[2.35rem] bg-primary p-7 sm:p-8 text-white shadow-[0_28px_72px_rgba(40,53,28,0.22)]">
          <div className="mb-6 inline-flex rounded-full bg-secondary-fixed px-4 py-1.5 text-[11px] font-extrabold tracking-[0.2em] text-on-secondary-fixed">
            《得救的確據》延伸學習 (B)
          </div>
          <h1 className="font-headline text-[2.2rem] sm:text-[2.35rem] leading-tight">
            確信 vs 迷信
          </h1>
          <p className="mt-5 text-[1.05rem] leading-8 text-on-primary-container">
            虛假的宗教導人迷信，但耶穌基督的信仰卻有根有據。正如 提摩太前書 1:15 所說：「基督耶穌降世，為要拯救罪人。這話是可信的，是十分可佩服的。」
          </p>
          <p className="mt-4 text-[1.05rem] leading-8 text-on-primary-container">
            在追尋信仰的過程中，您也許已經思考過信耶穌的根據。若想進一步認識信仰的憑據，請試用《DT-Chat: Reasons to Believe》對話機器人作為學習工具。使用步驟如下：
          </p>
        </section>

        <div className="mt-8 grid gap-6">
          <StepSection number="1" title="開啟《DT-Chat: Reasons to Believe》">
            <p>
              在香港使用《DT-Chat: Reasons to Believe》，請先連接 VPN，然後按以下連結開啟 NotebookLM 對話工具：
            </p>
            <a
              href={NOTEBOOKLM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-secondary px-6 py-3 text-sm font-extrabold tracking-[0.06em] text-white shadow-[0_14px_34px_rgba(121,89,0,0.22)] transition hover:brightness-105 active:scale-95"
            >
              <Icon name="open_in_new" className="text-[18px]" />
              開啟 NotebookLM DT-Chat: Reasons to Believe
            </a>
          </StepSection>

          <StepSection number="2" title="提問">
            <p>
              開啟《DT-Chat: Reasons to Believe》後，在對話窗提出你感興趣的問題，研讀答案，並可跟進提問。
            </p>
            <div className="rounded-[1.35rem] border border-secondary/20 bg-secondary-fixed/20 p-4 text-sm leading-7 text-primary">
              <div className="flex items-start gap-2.5">
                <Icon name="tips_and_updates" className="mt-0.5 shrink-0 text-[18px] text-secondary" />
                <p>
                  提示：你可以用中文或英文發問，並針對回覆繼續追問聖經出處與歷史背景，幫助自己更深入理解。
                </p>
              </div>
            </div>
          </StepSection>

          <StepSection number="3" title="例子">
            <p>你可以複製以下提問，直接貼上到對話窗檢視答覆：</p>
            <div className="grid gap-3">
              {exampleQuestions.map((question) => (
                <ExampleQuestionCard key={question} question={question} />
              ))}
            </div>
            <div className="mt-2 rounded-[1.45rem] bg-surface-container-low p-5 text-sm leading-7 text-on-surface-variant">
              <p>
                若你無法使用《DT-Chat: Reasons to Believe》，可參閱以下參考文件，進一步認識信仰的憑據與聖經的可靠性：
              </p>
              <a
                href={assetPath('assets/bible-inspired-reference.pdf')}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-container-lowest px-5 py-2.5 text-xs font-extrabold text-primary transition hover:border-secondary/50 hover:bg-surface active:scale-95"
              >
                <Icon name="picture_as_pdf" className="text-[17px] text-secondary" />
                聖經是神默示的參考文件.pdf
              </a>
            </div>
          </StepSection>
        </div>

        <section className="mt-8">
          <JourneyPager
            previous={{ to: '/journey/salvation-assurance', label: '得救的確據' }}
            next={{ to: '/journey/salvation-assurance/are-you-saved', label: '延伸學習 (A)' }}
          />
        </section>
      </main>
    </>
  );
}
