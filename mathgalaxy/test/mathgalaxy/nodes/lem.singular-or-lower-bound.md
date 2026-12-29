# 要么奇异、要么有下界　`lem.singular-or-lower-bound`
两个有限正测度若不相互奇异，则在某个正测度集上一个支配另一个的正倍数
layer 28 · 引理 · 符号测度与分解 · 实变函数+数学分析
[在星图里打开](../#n=lem.singular-or-lower-bound)　·　[节点索引](../index.md)

设 $\nu$、$\mu$ 都是**有限**测度。则二者必有一个成立：

- $\nu \perp  \mu$；或
- 存在 $\varepsilon > 0$ 与 $E \in \mathcal{M}$，$\mu(E) > 0$，使 $\nu \ge \varepsilon \mu$ 在 $E$ 上成立（即 $\nu(F) \ge \varepsilon \mu(F)$ 对一切可测 $F \subseteq E$）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.singular-or-lower-bound.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.singular-or-lower-bound.4.md)

refs: G. B. Folland, Real Analysis, 2nd ed., Lemma 3.7, p. 89

## 说明
在 Radon–Nikodym 分解中，如果剩余测度尚未与基准测度奇异，第二种情形便允许在一个正测度集上把候选密度提高一个正常数。

引用：`lem.singular-or-lower-bound`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
