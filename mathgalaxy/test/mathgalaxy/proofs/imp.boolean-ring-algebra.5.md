# 逐条验证两种构造，再比较复合
`imp.boolean-ring-algebra` · 推出 · strong 边 · 根 `../`

`def.boolean-ring` 布尔环 + `def.ring` 环 + `prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.boolean-algebra` 布尔代数 + `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律 → `prop.boolean-ring-algebra` 布尔代数与含幺布尔环的对应

**两种构造互逆。** 从环出发，记 $x=a(1+b)$、$y=(1+a)b$，由 $a(1+a)=0$ 有 $xy=0$，所以
$$x\vee y=x+y=a+ab+b+ab=a+b,$$
乘法也相同。从代数出发，新偏序 $ab=a$ 就是原来的 $a\le b$。偏序决定上、下确界以及最小元和最大元，再由补元的唯一性决定 $\neg$，所以得到原来的布尔代数。

**同态。** $\wedge,\vee,\neg,0,1$ 都由 $+,\cdot,0,1$ 的公式给出，反过来 $+,\cdot$ 也由 $\wedge,\vee,\neg$ 的公式给出，因此映射保持其中一组运算当且仅当它保持另一组。∎
