# 逐条验证两种构造，再比较复合
`imp.boolean-ring-algebra` · 推出 · strong 边 · 根 `../`

`def.boolean-ring` 布尔环 + `def.ring` 环 + `prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.boolean-algebra` 布尔代数 + `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律 → `prop.boolean-ring-algebra` 布尔代数与含幺布尔环的对应

**从环到代数。** 由 `prop.boolean-ring-laws`，$B$ 交换，且 $2x=0$。先验证 $a\le b\iff ab=a$ 是偏序。自反性即 $a^2=a$。若 $ab=a$ 且 $ba=b$，由交换性 $a=b$。若 $ab=a$、$bc=b$，则 $ac=abc=ab=a$。

由 $(ab)a=ab=(ab)b$，$ab$ 是 $a,b$ 的下界。若 $c\le a$ 且 $c\le b$，则 $c(ab)=cb=c$，故 $ab$ 是下确界。令 $s=a+b+ab$，则 $as=a+ab+ab=a$，同理 $bs=b$，所以 $s$ 是上界。若 $ac=a$ 且 $bc=b$，则 $sc=s$，故 $s$ 是上确界。又 $0\cdot a=0$、$a\cdot1=a$，所以 $0$ 和 $1$ 是最小元和最大元。

> 续见 proofs/imp.boolean-ring-algebra.2.md
