import {describe,it,expect} from 'vitest';
import {cmsDefaults} from '@/content/cms-defaults';
import {cmsSchemas,parseCms,readCmsRows} from '@/content/cms-schema';
import {getContent} from '@/content';
import {validateMediaFile} from '@/lib/media-validation';
describe('Admin content publishing rules',()=>{
 it('preserves all 63 existing projects as valid editable records',()=>{const projects=cmsSchemas.projects.parse(cmsDefaults.projects);expect(projects).toHaveLength(63);});
 it('does not show hidden projects in public content',()=>{const records=cmsSchemas.projects.parse(cmsDefaults.projects);const first=records[0];if(!first)throw new Error('missing project');const c=getContent('ar',{projects:records.map(p=>({...p,visible:p.slug!==first.slug}))});expect(c.projects).toHaveLength(62);expect(c.getProject(first.slug)).toBeUndefined();});
 it('reads published values and ignores drafts',()=>{const records=cmsSchemas.projects.parse(cmsDefaults.projects);const cms=readCmsRows([{key:'projects',published:records}]);expect(getContent('ar',cms).projects).toHaveLength(63);expect(readCmsRows([{key:'projects',published:{}}]).projects).toBeUndefined();});
 it('rejects duplicate project URLs',()=>{const records=cmsSchemas.projects.parse(cmsDefaults.projects);expect(()=>parseCms('projects',[...records,records[0]])).toThrow();});
 it('keeps advertising disabled without an actual pixel number',()=>{expect(()=>parseCms('tracking',{enabled:true,pixelId:''})).toThrow();expect(parseCms('tracking',{enabled:false,pixelId:''})).toEqual({enabled:false,pixelId:''});});
 it('rejects arbitrary tracking scripts',()=>{expect(()=>parseCms('tracking',{enabled:true,pixelId:'<script>alert(1)</script>'})).toThrow();});
 it('accepts only JPG PNG and WebP uploads',()=>{expect(validateMediaFile({type:'image/svg+xml',size:100})).not.toBeNull();expect(validateMediaFile({type:'image/jpeg',size:100})).toBeNull();});
 it('limits image uploads to 10 MB',()=>{expect(validateMediaFile({type:'image/webp',size:10*1024*1024})).toBeNull();expect(validateMediaFile({type:'image/webp',size:10*1024*1024+1})).not.toBeNull();});
});
