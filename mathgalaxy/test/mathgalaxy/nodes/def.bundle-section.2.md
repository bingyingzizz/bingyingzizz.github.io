# 丛的截面　`def.bundle-section`　·　续页（第 2 页）
[在星图里打开](../#n=def.bundle-section)　·　第 1 页 [nodes/def.bundle-section.md](./def.bundle-section.md)

## 陈述（续）
**在说什么**：截面就是「在每根纤维里各挑一个元素、且挑得光滑」—— 它是向量场在一般向量丛里的替身。函数、向量场、微分形式都是截面。

设 $\pi : E \to M$ 是秩 $k$ 的光滑向量丛，标量域 $\mathbb K$ 为 $\mathbb R$ 或 $\mathbb C$。$E$ 的一个**截面**是光滑映射 $s : M \to E$ 使

$$\pi \circ s = \operatorname{id}_{M},$$

即 $s(p) \in E_{p}$ 对每个 $p$ 成立。全体记 $\Gamma(M,E)$ 或 $\Gamma(E)$。

在局部平凡化 $\Phi : \pi^{-1}(U) \to U \times \mathbb K^{k}$ 下，截面写成 $(\operatorname{id}, \sigma)$，其中 $\sigma : U \to \mathbb K^{k}$ 光滑；以标准基在 $\Phi^{-1}$ 下的像 $e_{1},\ldots,e_{k}$ 为局部标架，得

$$s\big|_{U} = \sum_{j=1}^{k} s^{j}\,e_{j},\qquad s^{j} \in C^{\infty}(U,\mathbb K).$$
在整个底空间上逐点构成基的一组光滑截面称为**整体标架**。

> 续见 [nodes/def.bundle-section.3.md](./def.bundle-section.3.md)
