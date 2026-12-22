import {test, expect } from '@playwright/test';

test('home page opens', {tag : '@smoke'}, async({page}) =>{
await page.goto('/');
await expect(page).toHaveTitle('Swag Labs');
})