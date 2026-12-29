# 形式幂级数的运算　`prop.formal-series-laws`
形式幂级数的可逆判据、复合与求导
layer 9 · 命题 · 函数列、幂级数与初等函数 · 数学分析+抽象代数
[在星图里打开](../#n=prop.formal-series-laws)　·　[节点索引](../index.md)

所属主题 · [形式幂级数](./def.formal-power-series.md)

设 $R$ 为交换含幺环，$F=\sum_{n\ge0}a_nx^n$、$G=\sum_{n\ge0}b_nx^n$ 属于 $R[[x]]$。

- $F$ 可逆当且仅当 $a_0$ 是 $R$ 中的单位。
- 若 $b_0=0$，则 $F(G)=\sum_{n\ge0}a_nG^n$ 可逐系数定义。
- 令 $DF=\sum_{n\ge1}na_nx^{n-1}$。则 $D(FG)=(DF)G+F(DG)$，且当 $b_0=0$ 时，$D(F(G))=(DF)(G)\,DG$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.lagrange-inversion`](../nodes/thm.lagrange-inversion.md) Lagrange 反演公式

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.formal-series-laws.2.md)

refs: P. J. Cameron, Notes on counting, §1.2, pp. 5–7, Proposition 1.1

引用：`prop.formal-series-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
