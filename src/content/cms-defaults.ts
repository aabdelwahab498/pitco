import { projectRecords } from './projects';
import {serviceRecords} from './services';
import {clientRecords} from './clients';
import {companyRecord} from './company';
import {openingSpecialties,workStages} from './photography';
import {messages} from '@/i18n/messages';
import type {CmsKey} from './cms-schema';
const strings = (l:'ar'|'en') => Object.fromEntries(Object.entries(messages[l]).map(([namespace,values])=>[namespace,Object.fromEntries(Object.entries(values).filter(([,v])=>typeof v==='string'))]));
export const cmsDefaults:Record<CmsKey,unknown>={projects:projectRecords,services:serviceRecords,clients:clientRecords,company:companyRecord,pages:{ar:strings('ar'),en:strings('en')},media:{},opening:openingSpecialties,stages:workStages,tracking:{pixelId:'',enabled:false}};
