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
import fellowshipExtensionAMarkdown from '../content/notion/fellowship-extension-a.md?raw';
import fellowshipExtensionBMarkdown from '../content/notion/fellowship-extension-b.md?raw';

const fellowshipScriptures = {
  eph219: {
    book: '以弗所書',
    reference: 'Eph 2:19',
    chinese:
      '這樣，你們不再作外人和客旅，是與聖徒同國，是神家裏的人了。',
  },
  heb102425: {
    book: '希伯來書',
    reference: 'Heb 10:24-25',
    chinese:
      '又要彼此相顧，激發愛心，勉勵行善。你們不可停止聚會，好像那些停止慣了的人，倒要彼此勸勉；既知道那日子臨近，就更當如此。',
  },
  phil234: {
    book: '腓立比書',
    reference: 'Phil 2:3-4',
    chinese:
      '凡事不可結黨，不可貪圖虛浮的榮耀；只要存心謙卑，各人看別人比自己強。各人不要單顧自己的事，也要顧別人的事。',
  },
  john133435: {
    book: '約翰福音',
    reference: 'John 13:34-35',
    chinese:
      '我賜給你們一條新命令，乃是叫你們彼此相愛；我怎樣愛你們，你們也要怎樣相愛。你們若有彼此相愛的心，眾人因此就認出你們是我的門徒了。',
  },
  eph41116: {
    book: '以弗所書',
    reference: 'Eph 4:11-16',
    chinese:
      '他所賜的，有使徒，有先知，有傳福音的，有牧師和教師，為要成全聖徒，各盡其職，建立基督的身體，直等到我們眾人在真道上同歸於一。',
  },
  heb31213: {
    book: '希伯來書',
    reference: 'Heb 3:12-13',
    chinese:
      '弟兄們，你們要謹慎，免得你們中間或有人存著不信的惡心，把永生神離棄了。總要趁著還有今日，天天彼此相勸，免得你們中間有人被罪迷惑，心裏就剛硬了。',
  },
};

const fellowshipHelp = [
  {
    label: '謙卑顧念別人',
    scripture: fellowshipScriptures.phil234,
  },
  {
    label: '彼此相愛作見證',
    scripture: fellowshipScriptures.john133435,
  },
  {
    label: '相顧、激發愛心、勉勵行善',
    scripture: fellowshipScriptures.heb102425,
  },
  {
    label: '各盡其職，建立基督身體',
    scripture: fellowshipScriptures.eph41116,
  },
  {
    label: '天天彼此相勸',
    scripture: fellowshipScriptures.heb31213,
  },
];

const reflectionPromptsA = [
  '「二人勝過一人」乃聖經真理。此真理如何應用於你？你能從基督徒同伴中獲益何處？又能為他們貢獻什麼？',
  '將「教會等同教堂」這誤解，可能引發哪些問題？',
  '你是否與一群基督徒同儕實踐著聖經所教導的團契？你將如何深化這份團契？',
  '從這篇「不該孤單」的延伸學習中，你得到了什麼啟發？',
];

const reflectionPromptsB = [
  '教會與團契有什麼關係？文章為什麼把它們形容為「家庭」？',
  '對你而言，你實際上是與哪些人一起團契互助？你所屬的地方教會是什麼？',
  '你在地方教會有好好發揮你的角色嗎？你打算如何改進？',
  '從這篇「教會家庭」的延伸學習中，你得到了什麼啟發？',
];

function FellowshipActionCard({ item }) {
  return (
    <article className="rounded-[1.7rem] bg-surface-container-low p-4">
      <div className="mb-4 flex items-center gap-3 text-secondary">
        <Icon name="groups" className="text-[20px]" />
        <h4 className="font-headline text-[1.2rem] leading-tight text-primary">
          {item.label}
        </h4>
      </div>
      <ScriptureToggle scripture={item.scripture} />
    </article>
  );
}

export function FellowshipScreen() {
  return (
    <>
      <PageHeader title="團契互助" backTo="/journey" />
      <main className="px-6 pb-36 pt-8 overflow-x-hidden">
        <LessonHeroBanner
          badge="新生命栽培 : (9)"
          title="團契互助"
          subtitle="Fellowship"
          description="基督徒的生活不是單打獨鬥。神召我們進入教會家庭，在信徒社群中彼此相愛、互相扶持，共同在基督裡成長。"
          stepId="fellowship"
        />


        <section className="mt-8 grid gap-5">
          <KeyVerseCard
            label="本課主題"
            icon="diversity_3"
            reference="希伯來書 Heb 10:24-25"
            chinese={fellowshipScriptures.heb102425.chinese}
          />

          <QuestionCard
            number="1"
            title="神想祂的兒女獨自過基督徒的生活，還是與其他弟兄姊妹一起呢？"
          >
            <div className="grid gap-3">
              <ScriptureToggle scripture={fellowshipScriptures.eph219} />
              <ScriptureToggle scripture={fellowshipScriptures.heb102425} />
            </div>
            <SavedAnswer storageKey="fellowship-q1" />
          </QuestionCard>

          <QuestionCard
            number="2"
            title="與弟兄姊妹的團契互助對基督徒生活尤其重要。神要我們如何彼此幫助？"
          >
            <div className="grid gap-4">
              {fellowshipHelp.map((item) => (
                <FellowshipActionCard key={item.label} item={item} />
              ))}
            </div>
            <SavedAnswer
              storageKey="fellowship-q2"
              placeholder="按經文歸納：謙卑、相愛、勸勉、建立、彼此相顧..."
            />
          </QuestionCard>

          <InfographicEmbedCard
            src="fellowship.html"
            badge="互動圖解"
            title="團契互助：從各自為政到彼此挑旺"
          />

          <QuestionCard
            number="3"
            title="你有照著上面經文的教導，時常與其他信徒團契互助嗎？時常與你團契互助的信徒是誰？"
          >
            <SavedAnswer storageKey="fellowship-q3" />
          </QuestionCard>

          <QuestionCard
            number="4"
            title="你會如何改進與弟兄姊妹的團契互助？"
          >
            <SavedAnswer storageKey="fellowship-q4" />
          </QuestionCard>

          <ExtensionCard
            badge="延伸學習 (A)"
            title="《團契互助》延伸學習 (A) : 不要獨行"
            to="/journey/fellowship/do-not-walk-alone"
          />
          <ExtensionCard
            badge="延伸學習 (B)"
            title="《團契互助》延伸學習 (B) : 教會家庭"
            to="/journey/fellowship/church-family"
          />
        </section>

        <section className="mt-8">
          <JourneyPager
            previous={{ to: '/journey/effective-prayer', label: '有效的祈禱' }}
            next={{ to: '/journey/witnessing', label: '見證主' }}
          />
        </section>
      </main>
    </>
  );
}

export function FellowshipDoNotWalkAloneScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="不要獨行"
      backTo="/journey/fellowship"
      backLabel="團契互助"
      badge="《團契互助》延伸學習 (A)"
      title="不要獨行"
      subtitle="改編自 Crosswalk 及 GotQuestions.org。"
      prompts={reflectionPromptsA}
      storagePrefix="fellowship-extension-a-reflection"
      markdown={fellowshipExtensionAMarkdown}
      siblingLink={{
        to: '/journey/fellowship/church-family',
        label: '延伸學習 (B)',
      }}
    />
  );
}

export function FellowshipChurchFamilyScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="教會家庭"
      backTo="/journey/fellowship"
      backLabel="團契互助"
      badge="《團契互助》延伸學習 (B)"
      title="教會家庭"
      subtitle="改編自 Crosswalk 及 GotQuestions.org。"
      prompts={reflectionPromptsB}
      storagePrefix="fellowship-extension-b-reflection"
      markdown={fellowshipExtensionBMarkdown}
      siblingLink={{
        to: '/journey/fellowship/do-not-walk-alone',
        label: '延伸學習 (A)',
      }}
    />
  );
}
