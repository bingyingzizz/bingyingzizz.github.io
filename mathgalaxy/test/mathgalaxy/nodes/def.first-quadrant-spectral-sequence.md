# 第一象限谱序列　`def.first-quadrant-spectral-sequence`
第一象限谱序列
layer 20 · 定义 · 过滤与谱序列 · 同调代数
[在星图里打开](../#n=def.first-quadrant-spectral-sequence)　·　[节点索引](../index.md)

一般概念 · [谱序列](./def.spectral-sequence.md)

若上同调型谱序列的各页在 $p<0$ 或 $q<0$ 时都有 $E_r^{p,q}=0$，则称为**第一象限谱序列**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.first-quadrant-spectral-sequence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.first-quadrant-spectral-sequence.3.md)

refs: Weibel, An Introduction to Homological Algebra, Ch. 5 §5.1–5.2；Le Stum, An introduction to condensed mathematics, §7.2

## 说明
固定第一象限中的 $(p,q)$。当 $r>\max(p,q+1)$ 时，进入该位置的微分来自第一指标为 $p-r<0$ 的位置，离开它的微分指向第二指标为 $q-r+1<0$ 的位置，故该格已稳定。这个界依赖于位置，不能据此断定全页退化，也没有指定收敛靶。

引用：`def.first-quadrant-spectral-sequence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
