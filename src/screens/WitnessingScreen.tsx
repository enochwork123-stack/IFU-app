import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { JourneyPager } from '../components/JourneyPager';
import { PageHeader } from '../components/PageHeader';
import { SavedAnswer } from '../components/SavedAnswer';
import { InfographicEmbedCard } from '../components/interactive/InfographicEmbedCard';
import {
  LessonHeroBanner,
  QuestionCard,
  ScriptureToggle,
  type LessonScripture,
} from '../components/lesson/LessonPrimitives';

const witnessingScriptures = {
  matt516: {
    book: '馬太福音',
    reference: 'Matt 5:16',
    chinese: '你們的光也當這樣照在人前，叫他們看見你們的好行為，便將榮耀歸給你們在天上的父。',
    english: 'In the same way, let your light shine before others, so that they may see your good works and give glory to your Father in heaven.',
  },
  matt103233: {
    book: '馬太福音',
    reference: 'Matt 10:32-33',
    chinese: '凡在人面前認我的，我在我天上的父面前，也必認他。凡在人面前不認我的，我在我天上的父面前，也必不認他。',
    english: 'Everyone therefore who acknowledges me before others, I also will acknowledge before my Father in heaven; but whoever denies me before others, I also will deny before my Father in heaven.',
  },
  mark51920: {
    book: '馬可福音',
    reference: 'Mark 5:19-20',
    chinese: '耶穌不許，卻對他說：「你回家去，到你的親屬那裡，將主為你所作的是何等大的事，是怎樣憐憫你，都告訴他們。」他就走了，在低加坡里傳揚耶穌為他做了何等大的事，眾人就都希奇。',
    english: 'But Jesus refused, and said to him, "Go home to your friends, and tell them how much the Lord has done for you, and what mercy he has shown you." And he went away and began to proclaim in the Decapolis how much Jesus has done for him; and everyone was amazed.',
  },
  john925: {
    book: '約翰福音',
    reference: 'John 9:25',
    chinese: '他說：「他是個罪人不是，我不知道；有一件事我知道，從前我是眼瞎的，如今能看見了。」',
    english: 'He answered, "I do not know whether he is a sinner. One thing I do know, that though I was blind, now I see."',
  },
} satisfies Record<string, LessonScripture>;

interface FillInTheBlankProps {
  storageKey: string;
  prefixText: string;
  placeholder?: string;
}

const FillInTheBlank: React.FC<FillInTheBlankProps> = ({
  storageKey,
  prefixText,
  placeholder = '填入答案...',
}) => (
  <div className="mt-3 flex w-full flex-col gap-1 overflow-hidden rounded-xl border border-outline-variant/30 bg-surface p-3">
    <span className="block break-words font-body text-sm font-bold text-primary">
      {prefixText}
    </span>
    <SavedAnswer
      storageKey={storageKey}
      placeholder={placeholder}
      rows={2}
      variant="compact"
      className="mt-1"
    />
  </div>
);

export const WitnessingScreen: React.FC = () => {
  return (
    <>
      <PageHeader title="見證主" backTo="/journey" />
      <main className="px-6 pb-36 pt-8 overflow-x-hidden">
        {/* Course Banner */}
        <LessonHeroBanner
          badge="新生命栽培 : (10)"
          title="見證主"
          subtitle="Witnessing"
          description="見證主就是向別人表明你是基督徒，已靠主耶穌成為神的兒女。神要我們以好行為與真誠的言詞在人面前承認祂，引導人認識主。"
          stepId="witnessing"
        />


        {/* Lesson Body */}
        <section className="mt-8 grid gap-6 w-full">

          {/* Question 1: Fill in the blanks + Open reflection */}
          <QuestionCard
            number="1"
            title="見證主就是向別人表明你是基督徒，已靠著主耶穌成為了神的兒女。神要我們作祂的見證人以："
          >
            <div className="space-y-4 w-full">
              <div className="p-4 rounded-2xl border border-outline-variant/40 bg-surface-container-low w-full">
                <ScriptureToggle scripture={witnessingScriptures.matt103233} />
                <FillInTheBlank
                  storageKey="witnessing-q1-a"
                  prefixText="太 10:32 向人承認："
                  placeholder="請填寫經文對應答案（例如：耶穌/祂）..."
                />
              </div>
              
              <div className="p-4 rounded-2xl border border-outline-variant/40 bg-surface-container-low w-full">
                <ScriptureToggle scripture={witnessingScriptures.mark51920} />
                <FillInTheBlank
                  storageKey="witnessing-q1-b"
                  prefixText="可 5:19-20 幫助其他人："
                  placeholder="請填寫經文對應答案（例如：將主所作的事告訴他們）..."
                />
              </div>

              <div className="p-4 rounded-2xl border border-outline-variant/40 bg-surface-container-low w-full">
                <ScriptureToggle scripture={witnessingScriptures.matt516} />
                <FillInTheBlank
                  storageKey="witnessing-q1-c"
                  prefixText="太 5:16 以你的言行讓神得："
                  placeholder="請填寫經文對應答案（例如：榮耀）..."
                />
              </div>

            </div>

            <div className="mt-6 border-t border-outline-variant/35 pt-5 w-full">
              <h4 className="font-headline text-[1.15rem] font-bold text-primary break-words">
                在這三方面你是否一個好的見證人？有遇到甚麼困難嗎？
              </h4>
              <SavedAnswer
                storageKey="witnessing-q1-d"
                placeholder="分享你在此三方面的個人反思與挑戰..."
              />
            </div>
          </QuestionCard>

          {/* Question 2 */}
          <QuestionCard
            number="2"
            title="太 10:32-33 試想神為何那麼重視我們要在人面前承認祂？你有否在人面前承認神？"
          >
            <ScriptureToggle scripture={witnessingScriptures.matt103233} />
            <SavedAnswer storageKey="witnessing-q2" />
          </QuestionCard>

          {/* Question 3 */}
          <QuestionCard
            number="3"
            title="約 9:25 這個開口作見證的人沒有特別學識和地位，也沒有接受過訓練，但他作了一個簡單而有力的見證。他講了哪兩件事？"
          >
            <ScriptureToggle scripture={witnessingScriptures.john925} />
            <SavedAnswer
              storageKey="witnessing-q3"
              placeholder="提示：講出之前和之後的改變..."
            />
          </QuestionCard>

          <InfographicEmbedCard
            src="witnessing.html"
            badge="互動圖解"
            title="見證主：行為、身分與言語見證"
          />

          {/* Personal Testimony Guidance Card (Instruction block only - no answer box) */}
          <section className="rounded-[2rem] bg-surface-container-low p-6 border border-outline-variant/30 shadow-sm w-full">
            <div className="flex items-center gap-3 text-secondary">
              <Icon name="info" className="text-[22px]" />
              <p className="font-body text-[10px] font-extrabold tracking-[0.2em]">
                見證指引
              </p>
            </div>
            <h3 className="mt-4 font-headline text-[1.35rem] font-bold text-primary break-words">
              撰寫個人得救見證
            </h3>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant break-words">
              正如 約 9:25 的例子，講述個人得救的經歷是個有力的方法去見證神。請寫下你的得救見證，包括信主前的境況、信主的經過和信主後的改變三部分（見附件 A）。
            </p>
            <div className="mt-4 rounded-xl bg-surface/50 p-4 text-xs leading-5 text-on-surface-variant space-y-1 w-full">
              <p className="font-bold text-secondary">原則與要求：</p>
              <p>1. 要精簡，可在三至五分鐘內講完（約 300 至 500 字）。</p>
              <p>2. 重點是把主耶穌在你身上所做的告訴人，不要像講道一般教訓人。</p>
              <p>3. 儘量用第一人稱「我」而不是「你」或「我們」。</p>
              <p>4. 適當時可引用一兩節經文。要謙卑坦誠，真誠道出遭遇，不要誇張失實。</p>
            </div>
            <Link
              to="/journey/witnessing/personal-testimony"
              className="mt-5 inline-flex items-center gap-3 rounded-full bg-secondary px-6 py-3 text-sm font-extrabold tracking-[0.12em] text-white shadow-[0_14px_34px_rgba(121,89,0,0.22)] transition-all hover:brightness-105 active:scale-95"
            >
              開始填寫見證
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </section>

          {/* Question 4 */}
          <QuestionCard
            number="4"
            title="你認為在你身邊的人，誰可能是神會使用你的見證去幫助他們認識主耶穌？"
          >
            <SavedAnswer
              storageKey="witnessing-q4"
              placeholder="寫下他們的姓名或關係，並在心裡為他們代禱（例如：家人、好友、同事等）..."
            />
          </QuestionCard>
        </section>

        {/* Navigation Pager */}
        <section className="mt-8 w-full">
          <JourneyPager
            previous={{ to: '/journey/fellowship', label: '團契互助' }}
            next={{ to: '/journey/life-goal', label: '人生目的' }}
          />
        </section>
      </main>
    </>
  );
};
