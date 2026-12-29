# 万有元素唯一到唯一同构　`prop.universal-unique-iso`
保持万有元素的同构唯一
layer 16 · 命题 · 预层与米田 · 范畴论
[在星图里打开](../#n=prop.universal-unique-iso)　·　[节点索引](../index.md)

所属主题 · [表示函子](./def.representable.md)

设 $F:\mathcal C\to\mathbf{Set}$，$(X,s)$ 和 $(Y,t)$ 是它的两组万有元素。则存在唯一的同构 $u:X\to Y$ 使 $F(u)(s)=t$。

## 为什么成立（入边，证明在 proofs/）
- [`def.representable`](../nodes/def.representable.md) 表示函子：双向使用万有性　[proofs/def-link.univuniq-yoneda.md](../proofs/def-link.univuniq-yoneda.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025-03-10), Exercise 1.23, p. 19

- …另有入边，续页见 [第 2 页](./prop.universal-unique-iso.2.md)

## 说明
唯一性要求同构保持指定的万有元素。若只看表示对象，可能还有别的同构。

引用：`prop.universal-unique-iso`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
