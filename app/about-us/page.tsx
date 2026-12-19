import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { generateBreadcrumbSchema } from "@/lib/breadcrumb-schema"
import { webPageSchema } from "@/lib/schema"

export const metadata: Metadata = {
  alternates: { canonical: "/about-us" },
  title: "About AI Diet Calculator",
  description:
    "What AI Diet Calculator is, how the calculators work, how the site earns money through affiliate links, and important health disclaimers.",
}

const pageSchema = [
  webPageSchema({
    path: "/about-us",
    name: "About AI Diet Calculator",
    description:
      "What AI Diet Calculator is, how the calculators work, how the site earns money through affiliate links, and important health disclaimers.",
    type: "AboutPage",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "https://aidietcalculator.com" },
    { name: "About", url: "https://aidietcalculator.com/about-us" },
  ]),
]

export default function AboutPage() {
  return (
    <LegalPage title="About AI Diet Calculator">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <p>
        AI Diet Calculator is a free set of nutrition and metabolism tools: BMI, BMR, calorie, macro, protein and ideal
        weight calculators, a combined calorie and protein diagnostic on the homepage, and a quick-start quiz. The site is operated by
        AiDietCalculator.com.
      </p>

      <h2>What the calculators do</h2>
      <p>
        Each calculator turns the numbers you enter into an estimate using widely used published formulas. Results are
        estimates. They cannot account for your medical history, body composition, medications or individual
        metabolism, and real needs vary from person to person.
      </p>

      <p>These calculators use published equations. They do not use an AI model to produce your numbers.</p>

      <h2>Equations we use</h2>
      <ul>
        <li>BMR and calories: Mifflin-St Jeor, multiplied by an activity factor from 1.2 to 1.725.</li>
        <li>Macros: protein from weight and goal (1.6, 1.8 or 2.2 g per kg), fat at 28% of calories, carbohydrate as the remainder.</li>
        <li>Protein: the same per-kilogram factors, chosen by goal.</li>
        <li>BMI: weight in kilograms divided by height in metres squared.</li>
        <li>Ideal weight: the Devine formula.</li>
      </ul>
      <p>
        Each calculator page shows its method, what it needs and what it leaves out. All six use one shared set of
        formulas, so the same inputs give the same numbers on every page.
      </p>

      <h2>Who this site is for</h2>
      <p>
        People who want real numbers for their own body to plan general nutrition, and who understand those numbers as
        estimates.
      </p>

      <h2>Who this site is not for</h2>
      <p>
        People looking for a medical diagnosis, a prescription or guaranteed weight loss. The tools are also not
        intended for children, or for anyone who is pregnant, nursing or managing a medical condition without
        professional guidance. If that is you, talk to a healthcare professional.
      </p>

      <h2>How we handle the method</h2>
      <p>
        We do not hide the method, and we show the trade-offs. A single equation cannot see muscle mass, medications or
        medical history, so a real need can sit above or below the estimate.
      </p>

      <h2>How this site is funded</h2>
      <p>
        This site contains affiliate links. If you click a link and buy a product, we may earn a commission from the
        seller at no extra cost to you. This includes links to products sold through the ClickBank marketplace, such as
        Gluco6. The commission is the reason those links appear, so please read the seller&apos;s own information and
        decide for yourself whether a product is right for you.
      </p>

      <h2 id="disclaimer">Medical disclaimer</h2>
      <p>
        The tools and articles on this site are for general information and education only. They are not medical advice
        and do not diagnose, treat, cure or prevent any condition. Talk with a qualified healthcare professional before
        changing your diet, starting an exercise program or taking any supplement, especially if you are pregnant or
        nursing, have a medical condition, or take medication. Never ignore or delay professional advice because of
        something you read here.
      </p>
      <p>
        Statements about supplements on this site have not been evaluated by the Food and Drug Administration. Products
        mentioned are not intended to diagnose, treat, cure or prevent any disease.
      </p>

      <h2>Your privacy</h2>
      <p>
        The calculators run in your browser and the values you enter are not sent to our servers. If you choose &quot;Remember my numbers&quot;, they stay in your own browser only. Read the{" "}
        <a href="/privacy-policy">privacy policy</a> for details.
      </p>

      <h2>Contact</h2>
      <p>
        Questions, corrections or feedback: <a href="mailto:legal@aidietcalculator.com">legal@aidietcalculator.com</a>.
      </p>
    </LegalPage>
  )
}
// end of file
