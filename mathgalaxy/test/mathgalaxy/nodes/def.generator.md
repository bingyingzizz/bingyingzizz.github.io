# 生成元集　`def.generator`
生成元集与生成元
layer 9 · 定义 · 拓扑斯 · 范畴论
[在星图里打开](../#n=def.generator)　·　[节点索引](../index.md)

相关性质与结果 · [生成元的余积刻画](./prop.generator-coproduct-epi.md)

范畴 $\mathcal{C}$ 的一个集合 $S \subseteq \mathcal{C}$ 叫**生成元集**，如果函子

$\mathcal C\longrightarrow\mathbf{Set}^S,\qquad X\longmapsto\bigl(\operatorname{Hom}_{\mathcal C}(a,X)\bigr)_{a\in S}$

是**忠实**的。等价地：只要 $f \ne g : X \to Y$，就存在 $a \in S$ 与 $g_{0} : a \to X$ 使 $f \circ g_{0} \ne g \circ g_{0}$。$S = \{G\}$ 时，$G$ 叫**生成元**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.generator.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.generator.3.md)

refs: Le Stum, An introduction to condensed mathematics, Definition 3.3.4, p. 75

> 说明见 `notes/def.generator.md`

引用：`def.generator`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
