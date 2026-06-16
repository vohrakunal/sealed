import { useHashRoute } from './router.js'
import { HER_NAME, MY_NAME, THE_QUESTION } from './config.js'

// Resolves the proposal content from the URL, falling back to config.js.
// URL params:  her, me, q, ix
//   /#/techy?her=Aisha&me=Kunal&q=Will%20you%20marry%20me%3F&ix=slide
// This is what makes a shared link auto-populate her name when she opens it.
//
// `defaultIx` lets each design choose its own signature interaction, which a
// shared ?ix= link can still override.
export function useProposal(defaultIx) {
  const { params } = useHashRoute()
  return {
    herName: params.get('her')?.trim() || HER_NAME,
    myName: params.get('me')?.trim() || MY_NAME,
    question: params.get('q')?.trim() || THE_QUESTION,
    ix: params.get('ix')?.trim() || defaultIx,
  }
}
