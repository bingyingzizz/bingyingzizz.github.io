# 单点质量等于分布函数的跳跃量　`prop.ls-atom`
单点质量等于分布函数的跳跃量
layer 31 · 命题 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=prop.ls-atom)　·　[节点索引](../index.md)

所属主题 · [Lebesgue–Stieltjes 测度](./def.lebesgue-stieltjes.md)

对递增右连续的 $F:\mathbb R\to\mathbb R$，有 $\mu_F(\{x\})=F(x)-F(x^-)$，其中 $F(x^-)=\sup_{t<x}F(t)$。

## 为什么成立（入边，证明在 proofs/）
- [`def.lebesgue-stieltjes`](../nodes/def.lebesgue-stieltjes.md) Lebesgue–Stieltjes 测度 + [`thm.ls-exists`](../nodes/thm.ls-exists.md) 分布函数与 Borel 测度的对应 + [`prop.measure-basic`](../nodes/prop.measure-basic.md) 测度的基本性质：缩小右端固定的半开区间　[proofs/imp.ls-atom.md](../proofs/imp.ls-atom.md)

refs: Folland, Real Analysis, §1.5

- …另有入边，续页见 [第 2 页](./prop.ls-atom.2.md)

## 说明
对有限复 Borel 测度及规范有界变差函数的跳跃与连续性判别，见 `prop.nbv-atom`。这里允许局部有限正测度的总质量为无穷，不要求分布函数归一化。

引用：`prop.ls-atom`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
