# Bessel 与 Parseval　`thm.bessel-parseval`
Bessel 不等式与 Parseval 等式
layer 25 · 定理 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=thm.bessel-parseval)　·　[节点索引](../index.md)

设 $H$ 为实或复内积空间（不要求完备），$\{e_i\}_{i \in I}$ 是其中的标准正交族。则对每个 $x \in H$，

**Bessel**：$\displaystyle \|x\|^2 \ge \sum_{i \in I} |\langle x, e_i\rangle|^2$；

且下列等价：

1. $\{e_i\}$ 是正交基；
2. 对每个 $x$ 取等号（**Parseval**）：$\|x\|^2 = \sum_i |\langle x, e_i\rangle|^2$；
3. 对每个 $x$：$x = \sum_{i \in I} \langle x, e_i\rangle\, e_i$（按范数收敛）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.bessel-parseval.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.bessel-parseval.5.md)

refs: W. Rudin, Real and Complex Analysis, §§4.14–4.18（有限正交和、任意指标集上的 Bessel 不等式与 Parseval 等式）

> 说明见 `notes/thm.bessel-parseval.md`

引用：`thm.bessel-parseval`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
