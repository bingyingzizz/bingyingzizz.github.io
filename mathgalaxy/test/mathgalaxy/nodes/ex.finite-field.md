# 四元域　`ex.finite-field`
用二次多项式构造四元域
layer 24 · 例 · 有限域 · 抽象代数
[在星图里打开](../#n=ex.finite-field)　·　[节点索引](../index.md)

一般结论 · [有限域](./def.finite-field.md)
所属主题 · [有限域](./def.finite-field.md)

令 $E=\mathbb F_2[x]/(x^2+x+1)$，记 $\omega=x+(x^2+x+1)$。则 $E$ 是四元域，其元素为 $0,1,\omega,1+\omega$。其中 $\omega^2=1+\omega$，$\omega^3=1$，故 $\omega$ 生成非零元乘法群。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.finite-field.2.md)

refs: J. S. Milne, Fields and Galois Theory, 1.25, p. 17 and Proposition 4.20, p. 53

## 说明
与之比较，$\mathbb Z/4\mathbb Z$ 也有四个元素，但非零的 $2$ 的平方为零，因而不是域。

引用：`ex.finite-field`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
