import Container from '../components/common/Container'
import Figure from '../components/common/Figure'
import PageIntro from '../components/common/PageIntro'
import SectionHeading from '../components/common/SectionHeading'
import Amenities from '../components/home/Amenities'
import Explore from '../components/home/Explore'
import FinalCta from '../components/home/FinalCta'

const principles = [
  { title: 'Welcome before paperwork', text: 'A greeting, a seat and something to drink come first. Coffee is a way of saying there is time.' },
  { title: 'Help without hovering', text: 'Staff are easy to find when you have a question, and leave you in peace when you do not.' },
  { title: 'Rooted in the place', text: 'Local food, local knowledge and gardens that belong to the landscape around them.' },
]

const prose = 'mt-6 max-w-lg leading-loose text-muted'

function AboutPage() {
  return (
    <>
      <PageIntro
        title="About the Hotel"
        description="Arba Minch Hotel is a fictional concept: a quiet retreat imagined for southern Ethiopia."
      />

      <section aria-labelledby="story-title" className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="story-title" title="The idea behind it" />
            <p className={prose}>
              It began with a simple picture: a traveller arriving after a long day on the road,
              stepping into a garden, and feeling no need to hurry.
            </p>
            <p className={prose}>
              The concept is built around that moment, with shaded paths, calm rooms and a
              table where a meal can last as long as the conversation does.
            </p>
          </div>
          <Figure src="/images/garden-path.png" alt="Paved path through a flowering tropical garden" />
        </Container>
      </section>

      <section aria-labelledby="philosophy-title" className="border-t border-line bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading id="philosophy-title" title="How we would host you" />
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {principles.map(({ title, text }) => (
              <li key={title} className="border-t border-gold pt-6">
                <h3 className="font-serif text-2xl font-semibold text-forest">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="inspiration-title" className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Figure src="/images/waterfall.png" alt="Wide waterfall dropping into a pool surrounded by forest" />
          <div>
            <SectionHeading id="inspiration-title" title="Named for forty springs" />
            <p className={prose}>
              Arba Minch means “forty springs” in Amharic. Water, groundwater forest and the
              ridge between Lakes Abaya and Chamo give the town its character.
            </p>
            <p className={prose}>
              The design borrows from that setting: deep greens, warm light and places to sit
              that look outward.
            </p>
          </div>
        </Container>
      </section>

      <Explore />
      <Amenities />
      <FinalCta />
    </>
  )
}

export default AboutPage
