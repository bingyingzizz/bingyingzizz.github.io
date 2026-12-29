# 布尔代数　`def.boolean-algebra`　·　续页（第 2 页）
[在星图里打开](../#n=def.boolean-algebra)　·　第 1 页 [nodes/def.boolean-algebra.md](./def.boolean-algebra.md)

## 陈述（续）
设 $(B,\le)$ 是偏序集。若它满足下列条件，则称 $B$ 为**布尔代数**。

- 任意两个元素 $a,b$ 有下确界 $a\wedge b$ 和上确界 $a\vee b$，且 $B$ 中有元素 $0,1$，使每个 $a\in B$ 都满足 $0\le a\le1$。
- 分配律 $a\wedge(b\vee c)=(a\wedge b)\vee(a\wedge c)$ 成立。
- 每个元素 $a$ 都有**补元** $\neg a$，即满足 $a\wedge(\neg a)=0$ 和 $a\vee(\neg a)=1$ 的元素。

两个布尔代数之间保持 $\wedge,\vee,\neg,0,1$ 的映射称为布尔代数的**同态**。

> 续见 [nodes/def.boolean-algebra.3.md](./def.boolean-algebra.3.md)
