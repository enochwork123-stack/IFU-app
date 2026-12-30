import React from 'react';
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

const lifeGoalScriptures = {
  john1010: {
    book: '約翰福音',
    reference: 'John 10:10',
    chinese: '盜賊來，無非要偷竊、殺害、毀壞；我來了，是要叫羊（或作人）得生命，並且得的更豐盛。',
    english: 'The thief comes only to steal and kill and destroy. I came that they may have life, and have it abundantly.',
  },
  gal220: {
    book: '加拉太書',
    reference: 'Gal 2:20',
    chinese: '我已經與基督同釘十字架，現在活著的不再是我，乃是基督在我裡面活著；並且我如今在肉身活著，是因信神的兒子而活；他是愛我，為我捨己。',
    english: 'I have been crucified with Christ, and it is no longer I who live, but it is Christ who lives in me. And the life I now live in the flesh I live by faith in the Son of God, who loved me and gave himself for me.',
  },
  matt633: {
    book: '馬太福音',
    reference: 'Matt 6:33',
    chinese: '你們要先求他的國和他的義，這些東西都要加給你們了。',
    english: 'But strive first for the kingdom of God and his righteousness, and all these things will be given to you as well.',
  },
  matt281920: {
    book: '馬太福音',
    reference: 'Matt 28:19-20',
    chinese: '所以，你們要去，使萬民作我的門徒，奉父、子、聖靈的名給他們施洗。凡我所吩咐你們的，都教訓他們遵守，我就常與你們同在，直到世界的末了。',
    english: 'Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, and teaching them to obey everything that I have commanded you. And remember, I am with you always, to the end of the age.',
  },
  eph42224: {
    book: '以弗所書',
    reference: 'Eph 4:22-24',
    chinese: '就要脫去你們從前行為上的舊人，這舊人是因私慾的迷惑漸漸變壞的；又要將你們的心志改換一新，並且穿上新人；這新人是照著神的形像造的，有真理的仁義和聖潔。',
    english: 'You were taught to put away your former way of life, your old self, corrupt and deluded by its lusts, and to be renewed in the spirit of your minds, and to clothe yourselves with the new self, created according to the likeness of God in true righteousness and holiness.',
  },
  john1421: {
    book: '約翰福音',
    reference: 'John 14:21',
    chinese: '有了我的命令又遵守的，這人就是愛我的；愛我的必蒙我父愛他，我也要愛他，並且要向他顯現。',
    english: 'They who have my commandments and keep them are those who love me; and those who love me will be loved by my Father, and I will love them and reveal myself to them.',
  },
} satisfies Record<string, LessonScripture>;

export const LifeGoalScreen: React.FC = () => {
  return (
    <>
      <PageHeader title="人生目的" backTo="/journey" />
      <main className="px-6 pb-36 pt-8">
        {/* Course Banner */}
        <LessonHeroBanner
          badge="新生命栽培 : (11)"
          title="人生目的"
          subtitle="Life Goal"
          description="主耶穌答應跟隨祂的人，能得豐盛的生命（約 10:10）。這是我們人生的正確方向。聖經教導我們該怎樣過這一生，為神的獨特呼召而活。"
          stepId="life-goal"
        />

        {/* Lesson Body */}
        <section className="mt-8 grid gap-6">


          {/* Question 1 */}
          <QuestionCard
            number="1"
            title="加 2:20 為何而活？"
          >
            <ScriptureToggle scripture={lifeGoalScriptures.gal220} />
            <SavedAnswer
              storageKey="life-goal-q1"
              placeholder="分享你對經文的理解與反思..."
            />
          </QuestionCard>

          {/* Question 2 */}
          <QuestionCard
            number="2"
            title="太 6:33 主吩咐我們在人生中要追求那兩樣東西？其他的事又怎樣？"
          >
            <ScriptureToggle scripture={lifeGoalScriptures.matt633} />
            <SavedAnswer
              storageKey="life-goal-q2"
              placeholder="列出主吩咐我們要先求的兩樣東西，以及你對「這些東西都要加給你們了」的信心與看法..."
            />
          </QuestionCard>

          {/* Question 3 */}
          <QuestionCard
            number="3"
            title="尋求「神的國」是甚麼意思？請查考 太 28:19-20："
          >
            <ScriptureToggle scripture={lifeGoalScriptures.matt281920} />
            <SavedAnswer
              storageKey="life-goal-q3"
              placeholder="根據經文，尋求神的國與大使命的關係..."
            />
          </QuestionCard>

          {/* Question 4 */}
          <QuestionCard
            number="4"
            title="尋求「神的義」是甚麼意思？請查考 弗 4:22-24; 約 14:21："
          >
            <div className="grid gap-3">
              <ScriptureToggle scripture={lifeGoalScriptures.eph42224} />
              <ScriptureToggle scripture={lifeGoalScriptures.john1421} />
            </div>
            <SavedAnswer
              storageKey="life-goal-q4"
              placeholder="結合「脫去舊人、穿上新人」以及「遵守命令以表達愛祂」，談談什麼是尋求神的義..."
            />
          </QuestionCard>

          <InfographicEmbedCard
            src="life_goal.html"
            badge="互動圖解"
            title="人生目的：誰坐在你人生的寶座作主？"
          />

          {/* Question 5 */}
          <QuestionCard
            number="5"
            title="你是否立志為神給你所定的正確人生目的而活？你需要甚麼幫助去實踐為神而活？"
          >
            <SavedAnswer
              storageKey="life-goal-q5"
              placeholder="寫下你的立志與實踐中所需的幫助..."
            />
          </QuestionCard>
        </section>

        {/* Navigation Pager */}
        <section className="mt-8">
          <JourneyPager
            previous={{ to: '/journey/witnessing', label: '見證主' }}
            next={{ to: '/journey/spiritual-growth', label: '屬靈生命的成長' }}
          />
        </section>
      </main>
    </>
  );
};
