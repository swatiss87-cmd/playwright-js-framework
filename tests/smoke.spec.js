import {test, expect } from '@playwright/test';

test('home page opens', {tag : '@smoke'}, async({page}) =>{
await page.goto('/');
expect(page).toHaveTitle('Swag Labs');
})