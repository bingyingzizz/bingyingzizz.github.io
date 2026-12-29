# Morse 引理　`thm.morse-lemma`
定理（Morse 引理）：非退化临界点附近的局部标准形
layer 34 · 定理 · 多元微分 · 数学分析
[在星图里打开](../#n=thm.morse-lemma)　·　[节点索引](../index.md)

设 $U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}$ 是 $C^{m+2}$（整数 $m \ge 1$），$a$ 是 $f$ 的**非退化临界点**（即 $\nabla f(a) = 0$ 且 $\det H_f(a) \ne 0$）。

记 $H_f(a)$ 的负特征值个数为 $\lambda$（按重数计）。

则存在 $a$ 附近的 **$C^{m}$ 坐标** $u = (u_1, \ldots, u_n)$（$u(a) = 0$）使

$$f = f(a) - u_1^{2} - \cdots - u_{\lambda}^{2} + u_{\lambda+1}^{2} + \cdots + u_n^{2}$$

$\lambda$ 即 $f$ 在 $a$ 的 **Morse 指数**。若 $f$ 光滑，坐标也可取为光滑坐标。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.morse-lemma.2.md)

refs: Milnor, Morse Theory, §2；Guillemin–Pollack, Differential Topology, §1

> 说明见 `notes/thm.morse-lemma.md`

引用：`thm.morse-lemma`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
