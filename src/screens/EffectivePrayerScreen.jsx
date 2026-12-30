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
import effectivePrayerExtensionAMarkdown from '../content/notion/effective-prayer-extension-a.md?raw';
import effectivePrayerExtensionBMarkdown from '../content/notion/effective-prayer-extension-b.md?raw';

const effectivePrayerScriptures = {
  phil467: {
    book: '腓立比書',
    reference: 'Phil 4:6-7',
    chinese:
      '應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。神所賜、出人意外的平安必在基督耶穌裏保守你們的心懷意念。',
  },
  matt7911: {
    book: '馬太福音',
    reference: 'Matt 7:9-11',
    chinese:
      '你們中間誰有兒子求餅，反給他石頭呢？求魚，反給他蛇呢？你們雖然不好，尚且知道拿好東西給兒女，何況你們在天上的父，豈不更把好東西給求他的人嗎？',
  },
  isa5912: {
    book: '以賽亞書',
    reference: 'Isa 59:1-2',
    chinese:
      '耶和華的膀臂並非縮短，不能拯救；耳朵並非發沉，不能聽見。但你們的罪孽使你們與神隔絕；你們的罪惡使他掩面不聽你們。',
  },
  james167: {
    book: '雅各書',
    reference: 'Jam 1:6-7',
    chinese:
      '只要憑著信心求，一點不疑惑；因為那疑惑的人，就像海中的波浪，被風吹動翻騰。這樣的人不要想從主那裏得甚麼。',
  },
  james423: {
    book: '雅各書',
    reference: 'Jam 4:2-3',
    chinese:
      '你們得不著，是因為你們不求。你們求也得不著，是因為你們妄求，要浪費在你們的宴樂中。',
  },
  john157: {
    book: '約翰福音',
    reference: 'John 15:7',
    chinese:
      '你們若常在我裏面，我的話也常在你們裏面，凡你們所願意的，祈求，就給你們成就。',
  },
  john514: {
    book: '約翰一書',
    reference: '1John 5:14',
    chinese:
      '我們若照他的旨意求甚麼，他就聽我們，這是我們向他所存坦然無懼的心。',
  },
};

const prayerBarriers = [
  {
    label: '罪使人與神隔絕',
    scripture: effectivePrayerScriptures.isa5912,
  },
  {
    label: '缺乏信心、心裏疑惑',
    scripture: effectivePrayerScriptures.james167,
  },
  {
    label: '自私或錯誤的動機',
    scripture: effectivePrayerScriptures.james423,
  },
];

const reflectionPromptsA = [
  '為什麼「總而言之，有效的禱告更在乎禱告的人，而非禱告的方式」？',
  '文章指出「有人說禱告其實不是改變神，而是調整自己，更多貼近神的心意。」你認同這個觀點嗎？',
  '從這篇「神悅納的禱告」的延伸學習中，你得到了什麼啟發？',
];

const reflectionPromptsB = [
  '試想若你與神成為好朋友，你的生命狀況以及你與神的關係，跟現在會有什麼分別？',
  '建立友誼需要雙方付出努力。你有努力經營與神的關係嗎？你打算如何加倍努力？',
  '從這篇「成為神的摯友」的延伸學習中，你得到了什麼啟發？',
];

function BarrierCard({ item }) {
  return (
    <article className="rounded-[1.7rem] bg-surface-container-low p-4">
      <div className="mb-4 flex items-center gap-3 text-secondary">
        <Icon name="report" className="text-[20px]" />
        <h4 className="font-headline text-[1.2rem] leading-tight text-primary">
          {item.label}
        </h4>
      </div>
      <ScriptureToggle scripture={item.scripture} />
    </article>
  );
}

export function EffectivePrayerScreen() {
  return (
    <>
      <PageHeader title="有效的祈禱" backTo="/journey" />
      <main className="px-6 pb-36 pt-8">
        <LessonHeroBanner
          badge="新生命栽培 : (8)"
          title="有效的祈禱"
          subtitle="Effective Prayer"
          description="學習有根有基的禱告生活。藉著遵行神的旨意、奉主的名祈求，以及持之以恆的禱告，我們能與神建立更深切的契合。"
          stepId="effective-prayer"
        />


        <section className="mt-8 grid gap-5">
          <KeyVerseCard
            label="本課金句"
            icon="forum"
            reference="腓立比書 Phil 4:6-7"
            chinese={effectivePrayerScriptures.phil467.chinese}
          />

          <QuestionCard
            number="1"
            title="溫習腓立比書 4:6-7。你有恆常禱告嗎？有否經驗神賜你內心的平安，或是答允你所祈求的？"
          >
            <ScriptureToggle scripture={effectivePrayerScriptures.phil467} />
            <SavedAnswer storageKey="effective-prayer-q1" />
          </QuestionCard>

          <QuestionCard
            number="2"
            title="讀馬太福音 7:9-11。神賜給祂的兒女是哪一類的禮物？若你求的是對你不好的東西，愛你的神會否照你所求而行？"
          >
            <ScriptureToggle scripture={effectivePrayerScriptures.matt7911} />
            <SavedAnswer storageKey="effective-prayer-q2" />
          </QuestionCard>

          <QuestionCard
            number="3"
            title="有時神不答允我們所祈求的事，可能有哪些原因？"
          >
            <div className="grid gap-4">
              {prayerBarriers.map((item) => (
                <BarrierCard key={item.label} item={item} />
              ))}
            </div>
            <SavedAnswer
              storageKey="effective-prayer-q3"
              placeholder="按經文歸納：罪、信心、動機等因素如何影響禱告..."
            />
          </QuestionCard>

          <QuestionCard
            number="4"
            title="從約翰福音 15:7 和約翰一書 5:14 歸納出哪些因素會使你的祈求有效。"
          >
            <div className="grid gap-3">
              <ScriptureToggle scripture={effectivePrayerScriptures.john157} />
              <ScriptureToggle scripture={effectivePrayerScriptures.john514} />
            </div>
            <SavedAnswer storageKey="effective-prayer-q4" />
          </QuestionCard>

          <InfographicEmbedCard
            src="effective_prayer.html"
            badge="互動圖解"
            title="有效的禱告：祈求、原則與神回應"
          />

          <QuestionCard
            number="5"
            title="你的祈禱是否常常都符合聖經的原則？哪些地方要改進？"
          >
            <SavedAnswer storageKey="effective-prayer-q5" />
          </QuestionCard>

          <ExtensionCard
            badge="延伸學習 (A)"
            title="《有效的祈禱》延伸學習 (A) : 神悅納的禱告"
            to="/journey/effective-prayer/acceptable-prayer"
          />
          <ExtensionCard
            badge="延伸學習 (B)"
            title="《有效的祈禱》延伸學習 (B) : 成為神的摯友"
            to="/journey/effective-prayer/friendship-with-god"
          />
        </section>

        <section className="mt-8">
          <JourneyPager
            previous={{ to: '/journey/bible-intake', label: '持守神的話' }}
            next={{ to: '/journey/fellowship', label: '團契互助' }}
          />
        </section>
      </main>
    </>
  );
}

export function EffectivePrayerAcceptablePrayerScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="神悅納的禱告"
      backTo="/journey/effective-prayer"
      backLabel="有效的祈禱"
      badge="《有效的祈禱》延伸學習 (A)"
      title="神悅納的禱告"
      subtitle="改編自 GotQuestions.org。"
      prompts={reflectionPromptsA}
      storagePrefix="effective-prayer-extension-a-reflection"
      markdown={effectivePrayerExtensionAMarkdown}
      siblingLink={{
        to: '/journey/effective-prayer/friendship-with-god',
        label: '延伸學習 (B)',
      }}
    />
  );
}

export function EffectivePrayerFriendshipWithGodScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="成為神的摯友"
      backTo="/journey/effective-prayer"
      backLabel="有效的祈禱"
      badge="《有效的祈禱》延伸學習 (B)"
      title="成為神的摯友"
      subtitle="改編自 Purpose Driven Life。"
      prompts={reflectionPromptsB}
      storagePrefix="effective-prayer-extension-b-reflection"
      markdown={effectivePrayerExtensionBMarkdown}
      siblingLink={{
        to: '/journey/effective-prayer/acceptable-prayer',
        label: '延伸學習 (A)',
      }}
    />
  );
}
