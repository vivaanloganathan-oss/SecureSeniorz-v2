import {inspect} from '../app/signals.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
test('ordinary text',()=>assert.deepEqual(inspect('See you for lunch at noon.').warnings,[]))
test('legitimate subdomain',()=>assert.deepEqual(inspect('PayPal','info@mail.paypal.com','paypal.com').warnings,[]))
test('false subdomain',()=>assert.match(inspect('https://paypal.com.verify.example.org').warnings.join(),/Compare/))
test('credential trick',()=>assert.match(inspect('https://irs.gov@example.org').warnings.join(),/actual destination/))
test('concealed link',()=>assert.match(inspect('hxxps://bit[.]ly/abcd').warnings.join(),/Short link/))
test('secrecy and payment pressure',()=>assert.ok(inspect('Keep it secret, buy gift cards immediately').warnings.length>=3))
test('sender mismatch',()=>assert.match(inspect('Invoice','billing@other.example.org','example.com').warnings.join(),/differs/))
test('unicode lookalike',()=>assert.match(inspect('https://pаypal.com').warnings.join(),/Internationalized/))
test('digit lookalike',()=>assert.match(inspect('paypa1.com').warnings.join(),/look-alike/))
