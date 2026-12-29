# 半开区间增量给出的预测度　`prop.ls-premeasure`
递增右连续函数的区间增量给出预测度
layer 29 · 命题 · 测度的构造 · 实变函数+数学分析
[在星图里打开](../#n=prop.ls-premeasure)　·　[节点索引](../index.md)

所属主题 · [预测度](./def.premeasure.md)

设 $F : \mathbb{R} \to \mathbb{R}$ 是**递增**且**右连续**的函数。对有限实数 $a<b$，在有界半开区间上定义

$$\mu_0( (a, b] ) = F(b) - F(a)$$

另定 $\mu_0(\emptyset)=0$。对这些区间的有限不交并，令其值为各段增量之和。所得集族是一个集合环 $\mathfrak A$，其成员都有界，故不含实轴。则 $\mu_0$ 在该环上良定义且为预测度。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.ls-premeasure.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.ls-premeasure.4.md)

refs: Folland, Real Analysis, §1.5；Rudi Weikard, Real Analysis, MA 645/646 (2024), §§7.2.1–7.2.3, pp. 42–43 (open intervals, outer measure construction)

> 说明见 `notes/prop.ls-premeasure.md`

引用：`prop.ls-premeasure`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
