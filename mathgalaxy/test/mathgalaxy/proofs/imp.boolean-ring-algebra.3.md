# 逐条验证两种构造，再比较复合
`imp.boolean-ring-algebra` · 推出 · strong 边 · 根 `../`

`def.boolean-ring` 布尔环 + `def.ring` 环 + `prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.boolean-algebra` 布尔代数 + `prop.boolean-algebra-laws` 布尔代数的补元与 De Morgan 律 → `prop.boolean-ring-algebra` 布尔代数与含幺布尔环的对应

**从代数到环。** 以下省去 $\wedge$，写 $ab=a\wedge b$，乘积先于 $\vee$ 计算，乘积中的补元都加括号。下确界满足结合律、交换律与 $a^2=a$，以 $1$ 为单位元。加法显然交换，$a+0=a$，$a+a=0$，所以每个元素是自身的加法逆元。由 `prop.boolean-algebra-laws` 的 De Morgan 律，
$$\neg(a+b)=\bigl((\neg a)\vee b\bigr)\wedge\bigl(a\vee(\neg b)\bigr)=ab\vee(\neg a)(\neg b).$$
因此
$$\begin{aligned}(a+b)+c&=(a+b)(\neg c)\vee\bigl(\neg(a+b)\bigr)c\\&=a(\neg b)(\neg c)\vee(\neg a)b(\neg c)\vee(\neg a)(\neg b)c\vee abc.\end{aligned}$$
右边关于 $a,b,c$ 对称，由加法交换性得结合律。又由 $\neg(cb)=(\neg c)\vee(\neg b)$ 和 

> 续见 proofs/imp.boolean-ring-algebra.4.md
