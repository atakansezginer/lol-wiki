import useFetch from './useFetch'
import { getLatestVersion } from '../services/api'

// current patch, needed for image urls
export default function useVersion() {
  const { data } = useFetch(getLatestVersion, [])
  return data
}
