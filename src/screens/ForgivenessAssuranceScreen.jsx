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
import forgivenessExtensionAMarkdown from '../content/notion/forgiveness-extension-a.md?raw';
import forgivenessExtensionBMarkdown from '../content/notion/forgiveness-extension-b.md?raw';

const forgivenessScriptures = {
  psalm3818: {
    book: '詩篇',
    reference: 'Psalm 38:18',
    chinese: '我要承認我的罪孽，我要因我的罪憂愁。',
    english: 'I confess my iniquity; I am sorry for my sin.',
  },
  prov2813: {
    book: '箴言',
    reference: 'Prov 28:13',
    chinese: '遮掩自己罪過的，必不亨通。承認離棄罪過的，必蒙憐恤。',
    english:
      'No one who conceals transgressions will prosper, but one who confesses and forsakes them will obtain mercy.',
  },
  rom71819: {
    book: '羅馬書',
    reference: 'Rom 7:18-19',
    chinese:
      '我也知道在我裡頭，就是我肉體之中，沒有良善。因為立志為善由得我，只是行出來由不得我。故此，我所願意的善，我反不作。我所不願意的惡，我倒去作。',
    english:
      'For I know that nothing good dwells within me, that is, in my flesh. I can will what is right, but I cannot do it.',
  },
  eph289: {
    book: '以弗所書',
    reference: 'Eph 2:8-9',
    chinese:
      '你們得救是本乎恩、也因著信，這並不是出於自己，乃是神所賜的，也不是出於行為，免得有人自誇。',
    english:
      'For by grace you have been saved through faith, and this is not your own doing; it is the gift of God - not the result of works, so that no one may boast.',
  },
  eph432: {
    book: '以弗所書',
    reference: 'Eph 4:32',
    chinese:
      '並要以恩慈相待，存憐憫的心，彼此饒恕，正如神在基督裡饒恕了你們一樣。',
    english:
      'Be kind to one another, tenderhearted, forgiving one another, as God in Christ has forgiven you.',
  },
  john1810: {
    book: '約翰一書',
    reference: '1John 1:8-10',
    chinese:
      '我們若說自己無罪，便是自欺，真理不在我們心裡了。我們若認自己的罪，神是信實的、是公義的，必要赦免我們的罪，洗淨我們一切的不義。我們若說自己沒有犯過罪，便是以神為說謊的，他的道也不在我們心裡了。',
    english:
      'If we say that we have no sin, we deceive ourselves, and the truth is not in us. If we confess our sins, he who is faithful and just will forgive us our sins and cleanse us from all unrighteousness.',
  },
  cor521: {
    book: '哥林多後書',
    reference: '2Cor 5:21',
    chinese: '神使那無罪的替我們成為罪，好叫我們在祂裡面成為神的義。',
  },
  john524: {
    book: '約翰福音',
    reference: 'John 5:24',
    chinese:
      '我實實在在地告訴你們：那聽我話又信差我來者的，就有永生，不至於定罪，是已經出死入生了。',
  },
  john316: {
    book: '約翰福音',
    reference: 'John 3:16',
    chinese: '叫一切信祂的，不致滅亡，反得永生。',
  },
  cor1534: {
    book: '哥林多前書',
    reference: '1Cor 15:3-4',
    chinese:
      '基督照聖經所說，為我們的罪死了，而且埋葬了，又照聖經所說第三天復活了。',
  },
};

const reflectionPromptsA = [
  '聖經所說的「犯罪」與現今社會法律上的「犯法」有何分別？',
  '基於什麼我們可以肯定能得到神的赦罪？',
  '信耶穌之後又再犯罪，應該怎麼辦？再認罪是否等於再一次得救？',
  '從這篇關於「赦罪的確據」的延伸學習中，你得到了什麼啟發？',
];

const reflectionPromptsB = [
  '將福音比喻為「傳給後世的產業」的意象對你有何啟示？',
  '為何耶穌的神性是基督在十字架上成就救贖的必要前提？',
  '基督的死如何滿足神的公義並確保給我們憐憫？',
  '耶穌的復活為何對我們的救贖及戰勝罪惡與死亡至關重要？',
  '從這篇關於「赦罪的確據」的延伸學習中，你得到了什麼啟發？',
];

export function ForgivenessAssuranceScreen() {
  return (
    <>
      <PageHeader title="赦罪的確據" backTo="/journey" />
      <main className="px-6 pb-36 pt-8">
        <LessonHeroBanner
          badge="新生命栽培 : (4)"
          title="赦罪的確據"
          subtitle="Assurance of Forgiveness"
          description="我們雖然已得新生命，但在世上仍會與罪交戰。當我們犯罪時，神為我們預備了認罪與赦免的恩典，使我們重獲與神和好的平安。"
          stepId="forgiveness-assurance"
        />


        <section className="mt-8 grid gap-5">
          <KeyVerseCard
            label="本課金句"
            icon="verified"
            reference="約翰一書 1John 1:8-10"
            chinese={forgivenessScriptures.john1810.chinese}
            english={forgivenessScriptures.john1810.english}
          />

          <QuestionCard
            number="1"
            title="信徒會犯罪嗎？聖經怎樣形容信徒在世上與罪的交戰？羅馬書 7:18-19；約翰一書 1:8"
          >
            <div className="grid gap-3">
              <ScriptureToggle scripture={forgivenessScriptures.rom71819} />
              <ScriptureToggle scripture={forgivenessScriptures.john1810} />
            </div>
            <SavedAnswer storageKey="forgiveness-assurance-q1" />
          </QuestionCard>

          <QuestionCard
            number="2"
            title="你若犯了罪，該怎樣做？神為你安排了什麼解救？約翰一書 1:9-10"
          >
            <ScriptureToggle scripture={forgivenessScriptures.john1810} />
            <SavedAnswer storageKey="forgiveness-assurance-q2" />
          </QuestionCard>

          <QuestionCard
            number="3"
            title="你得赦罪的基礎是什麼？這與你信主時得赦罪的情況一致。以弗所書 2:8-9"
          >
            <ScriptureToggle scripture={forgivenessScriptures.eph289} />
            <SavedAnswer storageKey="forgiveness-assurance-q3" />
          </QuestionCard>

          <QuestionCard number="4" title="認罪的人應該有什麼態度和行動？">
            <div className="grid gap-4">
              {[
                ['詩篇 38:18', forgivenessScriptures.psalm3818],
                ['箴言 28:13', forgivenessScriptures.prov2813],
                ['以弗所書 4:32', forgivenessScriptures.eph432],
              ].map(([label, scripture]) => (
                <div
                  key={label}
                  className="rounded-[1.55rem] bg-surface-container-low p-5"
                >
                  <h4 className="font-headline text-[1.25rem] leading-tight text-primary">
                    {label}
                  </h4>
                  <div className="mt-5">
                    <ScriptureToggle scripture={scripture} />
                  </div>
                  <SavedAnswer
                    storageKey={`forgiveness-assurance-q4-${scripture.reference}`}
                  />
                </div>
              ))}
            </div>
          </QuestionCard>

          <InfographicEmbedCard
            src="forgiveness_assurance.html"
            badge="互動圖解"
            title="赦罪的確據：罪的捆綁與十架赦免"
          />

          <QuestionCard
            number="5"
            title="你有常常作認罪的禱告嗎？若你有甚麼仍未求神赦免的罪，請立即向神承認，並感謝祂的赦免。"
          >
            <SavedAnswer storageKey="forgiveness-assurance-q5" />
          </QuestionCard>

          <ExtensionCard
            badge="延伸學習 (A)"
            title="《赦罪的確據》延伸學習 (A) : 認罪與赦罪"
            to="/journey/forgiveness-assurance/confession-and-forgiveness"
          />
          <ExtensionCard
            badge="延伸學習 (B)"
            title="《赦罪的確據》延伸學習 (B) : 罪怎能得赦免？"
            to="/journey/forgiveness-assurance/how-can-sin-be-forgiven"
          />
        </section>

        <section className="mt-8">
          <JourneyPager
            previous={{ to: '/journey/prayer-assurance', label: '禱告的確據' }}
            next={{ to: '/journey/victory-assurance', label: '得勝的確據' }}
          />
        </section>
      </main>
    </>
  );
}

export function ForgivenessConfessionAndForgivenessScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="認罪與赦罪"
      backTo="/journey/forgiveness-assurance"
      backLabel="赦罪的確據"
      badge="《赦罪的確據》延伸學習 (A)"
      title="認罪與赦罪"
      subtitle="改編自 J.I. Packer、Billy Graham Evangelistic Association、gotquestions.org 及《由初信到成長》。"
      prompts={reflectionPromptsA}
      storagePrefix="forgiveness-extension-a-reflection"
      markdown={forgivenessExtensionAMarkdown}
      siblingLink={{
        to: '/journey/forgiveness-assurance/how-can-sin-be-forgiven',
        label: '延伸學習 (B)',
      }}
    />
  );
}

export function ForgivenessHowCanSinBeForgivenScreen() {
  return (
    <ExtensionStudyReader
      pageTitle="罪怎能得赦免？"
      backTo="/journey/forgiveness-assurance"
      backLabel="赦罪的確據"
      badge="《赦罪的確據》延伸學習 (B)"
      title="罪怎能得赦免？"
      subtitle="改編自 Greg Ogden, “The Hope Jesus Offers”。"
      prompts={reflectionPromptsB}
      storagePrefix="forgiveness-extension-b-reflection"
      markdown={forgivenessExtensionBMarkdown}
      siblingLink={{
        to: '/journey/forgiveness-assurance/confession-and-forgiveness',
        label: '延伸學習 (A)',
      }}
    />
  );
}
