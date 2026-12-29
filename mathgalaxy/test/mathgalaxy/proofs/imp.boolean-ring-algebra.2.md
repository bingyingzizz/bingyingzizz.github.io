# 逐条验证两种构造，再比较复合
`imp.boolean-ring-algebra` · 推出 · strong 边 · 根 `../`

`def.boolean-ring` 布尔环 + `def.ring` 环 + `prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.boolean-algebra` 布尔代数 + `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律 → `prop.boolean-ring-algebra` 布尔代数与含幺布尔环的对应

分配律的两边都等于 $ab+ac+abc$，因为 $(ab)(ac)=abc$。最后 $a(1+a)=0$，且 $a\vee(1+a)=a+(1+a)+0=1$，所以 $1+a$ 是 $a$ 的补元。

> 续见 proofs/imp.boolean-ring-algebra.3.md
