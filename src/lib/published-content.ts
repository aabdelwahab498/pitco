import {queryOptions} from '@tanstack/react-query';
import {getPublishedContent} from './cms.functions';
export const publishedContentOptions=queryOptions({queryKey:['published-content'],queryFn:()=>getPublishedContent(),staleTime:60000});
