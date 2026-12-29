# 张量 ⊣ 内 Hom　`prop.tensor-hom-adjunction`
$(-) \otimes V \dashv \operatorname{Hom}(V, -)$
layer 24 · 命题 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=prop.tensor-hom-adjunction)　·　[节点索引](../index.md)

一般结论 · [张量与内同态的伴随](./thm.hom-tensor-adjunction-mod.md)

固定域 $K$ 上的向量空间 $V$。对一切 $K$-向量空间 $W, U$ 有自然同构

$$\operatorname{Hom}_K(W \otimes V,\ U) \;\cong\; \operatorname{Hom}_K\bigl( W,\ \operatorname{Hom}_K(V, U) \bigr)$$

即函子 $(-) \otimes V$ 是 $\operatorname{Hom}(V, -)$ 的**左伴随**：

$$(-) \otimes_K V \;\dashv\; \operatorname{Hom}_K(V, -)$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.tensor-hom-adjunction.2.md)

refs: The Stacks Project, Commutative Algebra, Tag 00DE

## 说明
这是 `thm.hom-tensor-adjunction-mod` 在系数环取域时的情形。右侧映射把 $w$ 送到线性映射 $v\mapsto f(w\otimes v)$，不要求空间有限维。

引用：`prop.tensor-hom-adjunction`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
