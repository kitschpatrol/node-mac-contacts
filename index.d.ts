/// <reference types="node" />

export function getAuthStatus(): AuthStatus
export function requestAccess(): Promise<'Denied' | 'Authorized'>
export function getAllContacts(
  extraProperties?: ContactExtraProperties,
): Contact[]
export function getContactsByName(
  name: string,
  extraProperties?: ContactExtraProperties,
): Contact[]
export function addNewContact(contact: AddOrUpdateContactOptions): boolean
export function updateContact(contact: AddOrUpdateContactOptions): boolean
export function deleteContact(contact: DeleteContactOptions): boolean

export interface listener extends NodeJS.EventEmitter<{
  'contact-changed': [external: boolean]
}> {
  setup(): void
  remove(): void
  isListening(): boolean
}

export const listener: listener

export type AuthStatus =
  'Not Determined' | 'Denied' | 'Authorized' | 'Restricted'

type AtLeastOne<T> = {
  [K in keyof T]: Pick<T, K> & Partial<T>
}[keyof T]

export type DeleteContactOptions = AtLeastOne<{
  identifier: string
  name: string
}>

export type AddOrUpdateContactOptions = AtLeastOne<{
  firstName: string
  middleName: string
  lastName: string
  nickname: string
  jobTitle: string
  departmentName: string
  organizationName: string
  birthday: string
  phoneNumbers: string[]
  emailAddresses: string[]
  urlAddresses: string[]
}>

export interface Contact extends ExtraProperties {
  identifier: string
  firstName: string
  lastName: string
  nickname: string
  birthday: string
  phoneNumbers: string[]
  emailAddresses: string[]
  postalAddresses: string[]
}

export type ContactExtraProperties = Array<keyof ExtraProperties>

interface ExtraProperties {
  middleName?: string
  jobTitle?: string
  departmentName?: string
  organizationName?: string
  note?: string
  contactImage?: Buffer
  contactThumbnailImage?: Buffer
  socialProfiles?: { service: string; username: string; url: string }[]
  instantMessageAddresses?: { service: string; username: string }[]
  urlAddresses?: string[]
}
