# 拓扑斯上的层即保极限的预层　`prop.topos-sheaf-limits`
拓扑斯上的层 $\iff$ 保持所有小极限
layer 23 · 命题 · 拓扑斯 · 范畴论
[在星图里打开](../#n=prop.topos-sheaf-limits)　·　[节点索引](../index.md)

所属主题 · [拓扑斯](./def.topos.md)

拓扑斯 $\mathcal{T}$（配标准拓扑）上的预层 $F : \mathcal{T}^{\mathrm{op}} \to \mathbf{Set}$ 是层 $\iff$ $F$ 保持所有小极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.topos-sheaf-limits.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.topos-sheaf-limits.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Exercise 3.42, pp. 76–77.

## 说明
这里要求保持的是 $\mathcal T^{\mathrm{op}}$ 中的小极限，即把 $\mathcal T$ 的小余极限变为集合的极限。大覆盖筛未必由小族生成；只需找到它所包含的小覆盖族，并沿筛中其他箭头拉回这个族来验证粘合。

引用：`prop.topos-sheaf-limits`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
