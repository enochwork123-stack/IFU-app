import { Icon } from '../components/Icon';
import { JourneyPager } from '../components/JourneyPager';
import { ExtensionStudyReader } from '../components/content/ExtensionStudyReader';
import { InfographicEmbedCard } from '../components/interactive/InfographicEmbedCard';
import { PageHeader } from '../components/PageHeader';
import { SavedAnswer } from '../components/SavedAnswer';
import {
  ExtensionCard,
  KeyVerseCard,
  LessonHeroBanner,
  QuestionCard,
  ScriptureToggle,
} from '../components/lesson/LessonPrimitives';
import bibleIntakeExtensionAMarkdown from '../content/notion/bible-intake-extension-a.md?raw';
import bibleIntakeExtensionBMarkdown from '../content/notion/bible-intake-extension-b.md?raw';

const bibleIntakeScriptures = {
  tim31617: {
    book: '提摩太後書',
    reference: '2Tim 3:16-17',
    chinese:
      '聖經都是神所默示的，於教訓、督責、使人歸正、教導人學義，都是有益的，叫屬神的人得以完全，預備行各樣的善事。',
    english:
      'All scripture is inspired by God and is useful for teaching, for reproof, for correction, and for training in righteousness.',
  },
  col316: {
    book: '歌羅西書',
    reference: 'Col 3:16',
    chinese:
      '當用各樣的智慧，把基督的道理豐豐富富地存在心裏，用詩章、頌詞、靈歌，彼此教導，互相勸戒，心被恩感，歌頌神。',
  },
  psalm123: {
    book: '詩篇',
    reference: 'Ps 1:2-3',
    chinese:
      '惟喜愛耶和華的律法，晝夜思想，這人便為有福！他要像一棵樹栽在溪水旁，按時候結果子，葉子也不枯乾。凡他所做的盡都順利。',
  },
  psalm119911: {
    book: '詩篇',
    reference: 'Ps 119:9,11',
    chinese:
      '少年人用甚麼潔淨他的行為呢？是要遵行你的話。我將你的話藏在心裏，免得我得罪你。',
  },
  acts1711: {
    book: '使徒行傳',
    reference: 'Acts 17:11',
    chinese:
      '這地方的人賢於帖撒羅尼迦的人，甘心領受這道，天天考查聖經，要曉得這道是與不是。',
  },
  rev13: {
    book: '啟示錄',
    reference: 'Rev 1:3',
    chinese:
      '念這書上預言的和那些聽見又遵守其中所記載的，都是有福的，因為日期近了。',
  },
  rom1017: {
    book: '羅馬書',
    reference: 'Rom 10:17',
    chinese: '可見信道是從聽道來的，聽道是從基督的話來的。',
  },
  james125: {
    book: '雅各書',
    reference: 'Jam 1:25',
    chinese:
      '惟有詳細察看那全備、使人自由之律法的，並且時常如此，這人既不是聽了就忘，乃是實在行出來，就在他所行的事上必然得福。',
  },
};

const bibleHandMethods = [
  {
    finger: '大拇指',
    method: '默想',
    english: 'Meditate',
    scripture: bibleIntakeScriptures.psalm123,
  },
  {
    finger: '食指',
    method: '背誦',
    english: 'Memorize',
    scripture: bibleIntakeScriptures.psalm119911,
  },
  {
    finger: '中指',
    method: '查考',
    english: 'Study',
    scripture: bibleIntakeScriptures.acts1711,
  },
  {
    finger: '無名指',
    method: '閱讀',
    english: 'Read',
    scripture: bibleIntakeScriptures.rev13,
  },
  {
    finger: '尾指',
    method: '聽',
    english: 'Hear',
    scripture: bibleIntakeScriptures.rom1017,
  },
  {
    finger: '掌心',
    method: '遵行',
    english: 'Obey',
    scripture: bibleIntakeScriptures.james125,
  },
];

const reflectionPrompts = [
  '聽別人講解聖經，與自己閱讀或查考聖經，有什麼分別？',
  '閱讀聖經與查考聖經有何不同？在幫助我們掌握神的話方面，兩者各有什麼作用？',
  '短片介紹的五種掌握聖經的方法中，你認為哪一種是基督徒最常使用的？哪一種最容易被忽略？',
  '從這短片中，你得到什麼啟發？',
];

function MethodCard({ item }) {
  return (
    <article className="rounded-[1.7rem] bg-surface-container-low p-4">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="font-body text-[11px] font-extrabold tracking-[0.2em] text-secondary">
            {item.finger}
          </p>
          <h4 className="mt-1 font-headline text-[1.35rem] leading-tight text-primary">
            {item.method}
          </h4>
        </div>
        <span className="rounded-full bg-secondary-fixed px-3 py-1 text-xs font-extrabold text-on-secondary-fixed">
          {item.english}
        </span>
      </div>
      <ScriptureToggle scripture={item.scripture} />
    </article>
  );
}

export function BibleIntakeScreen() {
  return (
    <>
      <PageHeader title="持守神的話" backTo="/journey" />
      <main className="px-6 pb-36 pt-8">
        <LessonHeroBanner
          badge="新生命栽培 : (7)"
          title="持守神的話"
          subtitle="Intake of the Bible"
          description="建立恆常讀經、聆聽、查考、背記和默想神話語的習慣，將神的話藏在心裡，使我們的新生命有根有基，不斷成長。"
          stepId="bible-intake"
        />


        <section className="mt-8 grid gap-5">
          <KeyVerseCard
            label="本課主題"
            icon="auto_stories"
            reference="歌羅西書 Col 3:16"
            chinese={bibleIntakeScriptures.col316.chinese}
          />

          <QuestionCard
            number="1"
            title="請溫習提摩太後書 3:16-17，你認同聖經是你人生的指南嗎？為甚麼？"
          >
            <ScriptureToggle scripture={bibleIntakeScriptures.tim31617} />
            <SavedAnswer storageKey="bible-intake-q1" />
          </QuestionCard>

          <QuestionCard
            number="2"
            title="神要我們用各種方法，好好掌握祂的話語。你能想到哪些方法可以把基督的道理豐豐富富地存在心裏？"
          >
            <ScriptureToggle scripture={bibleIntakeScriptures.col316} />
            <div className="grid gap-4">
              {bibleHandMethods.map((item) => (
                <MethodCard key={item.finger} item={item} />
              ))}
            </div>
            <SavedAnswer
              storageKey="bible-intake-q2"
              placeholder="寫下你想更常使用的讀經、查考、背誦、默想或遵行方法..."
            />
          </QuestionCard>

          <InfographicEmbedCard
            src="word_hand.html"
            badge="互動圖解"
            title="聖經手"
          />

          <section className="rounded-[2rem] bg-secondary-fixed/35 p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
            <div className="flex items-center gap-3 text-secondary">
              <Icon name="tips_and_updates" className="text-[22px]" />
              <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
                學習提示
              </p>
            </div>
            <div className="mt-5 space-y-4 text-[1.02rem] leading-8 text-primary">
              <p>
                這五種方法好比五隻手指。你若只用一隻或兩隻手指去拿聖經，它會很容易掉下來；若用整隻手去拿，便會更穩妥。
              </p>
              <p>
                大拇指象徵默想，它要與另外四隻手指合在一起才可緊握東西。掌心則提醒我們，把神的話實在行出來。
              </p>
            </div>
          </section>

          <QuestionCard
            number="3"
            title="你想在哪方面增強對聖經的掌握？"
          >
            <SavedAnswer storageKey="bible-intake-q3" />
          </QuestionCard>

          <ExtensionCard
            badge="延伸學習 (A)"
            title="《持守神的話》延伸學習 (A) : 聖經手"
            to="/journey/bible-intake/word-hand"
          />
          <ExtensionCard
            badge="延伸學習 (B)"
            title="《持守神的話》延伸學習 (B) : 掌握神的話"
            to="/journey/bible-intake/grasping-gods-word"
          />
        </section>

        <section className="mt-8">
          <JourneyPager
            previous={{ to: '/journey/bible-authority', label: '聖經的權威' }}
            next={{ to: '/journey/effective-prayer', label: '有效的祈禱' }}
          />
        </section>
      </main>
    </>
  );
}

export function BibleIntakeWordHandScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="聖經手"
      backTo="/journey/bible-intake"
      backLabel="持守神的話"
      badge="《持守神的話》延伸學習 (A)"
      title="聖經手"
      subtitle="改編自 The Navigators “The Word Hand”。"
      prompts={reflectionPrompts}
      promptHeading="細看以下短片及文字介紹，並思考："
      storagePrefix="bible-intake-extension-a-reflection"
      markdown={bibleIntakeExtensionAMarkdown}
      siblingLink={{
        to: '/journey/bible-intake/grasping-gods-word',
        label: '延伸學習 (B)',
      }}
    />
  );
}

export function BibleIntakeGraspingGodsWordScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="掌握神的話"
      backTo="/journey/bible-intake"
      backLabel="持守神的話"
      badge="《持守神的話》延伸學習 (B)"
      title="掌握神的話"
      subtitle="改編自 The Navigators “The Word Hand”。"
      prompts={reflectionPrompts}
      promptHeading="細看以下短片及文字介紹，並思考："
      storagePrefix="bible-intake-extension-b-reflection"
      markdown={bibleIntakeExtensionBMarkdown}
      siblingLink={{
        to: '/journey/bible-intake/word-hand',
        label: '延伸學習 (A)',
      }}
    />
  );
}
