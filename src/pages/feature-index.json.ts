import type { APIRoute } from 'astro';
import { getFeatures, versions } from '../config/features';

export const GET: APIRoute = async () => Response.json({ versions, features: await getFeatures() });
