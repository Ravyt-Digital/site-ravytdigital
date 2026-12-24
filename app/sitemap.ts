import {articles, blogPath} from '@/lib/blog';
import {pages} from '@/lib/landing';
import type {MetadataRoute} from 'next';
import {SITE_URL} from '@/lib/site';
import {websitePath} from '@/lib/services';
import {projectsPath} from '@/lib/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', websitePath, projectsPath, '/indique', blogPath, ...articles.map(a=>a.path), ...Object.values(pages).map(p=>'/'+p.slug)]
    .map(path => ({url: SITE_URL + path}));
}
