import { useSession } from '../../state/sessionContext'
import Calls from './Calls'
import Intro from './Intro'

/** First visit shows the C0 intro; once availability is saved, the C1 calls landing. */
export default function BookingsIndex() {
  const { session } = useSession()
  return session.availabilitySaved ? <Calls /> : <Intro />
}
