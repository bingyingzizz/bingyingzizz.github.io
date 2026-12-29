# Fatou 引理　`lem.fatou`
Fatou 引理（Fatou's Lemma）
layer 30 · 引理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=lem.fatou)　·　[节点索引](../index.md)

特例 · [Fatou 的推论](./cor.fatou.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_n\} \subseteq L^+$，则

$$\int \liminf_{n\to\infty} f_n \le \liminf_{n\to\infty} \int f_n$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.dct`](../nodes/thm.dct.md) 控制收敛定理

- …另有出边，续页见 [第 3 页](./lem.fatou.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.fatou.2.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.1.11, p. 3；Folland, Real Analysis, Theorem 2.18

外部：Wikipedia https://en.wikipedia.org/wiki/Fatou%27s_lemma

## 说明
不等式比较的是逐点下极限的积分和积分列的下极限。取实轴上区间 $[n,n+1]$ 的示性函数及 Lebesgue 测度，左边为零，右边为一。非单调也可取等号，例如概率空间上交替取常函数零与一。

引用：`lem.fatou`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
