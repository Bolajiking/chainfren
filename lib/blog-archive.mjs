// Posts from 2024 or earlier describe an older Chainfren, so they carry a label
// and sit below anything newer. Order inside each group is left as it came.
export const ARCHIVE_YEAR = 2024

export function archiveLabel(iso) {
  const year = iso ? new Date(iso).getUTCFullYear() : NaN
  return year <= ARCHIVE_YEAR ? `Archive, ${year}` : null
}

export function currentFirst(posts) {
  return [
    ...posts.filter((p) => !archiveLabel(p.sys?.createdAt)),
    ...posts.filter((p) => archiveLabel(p.sys?.createdAt)),
  ]
}
