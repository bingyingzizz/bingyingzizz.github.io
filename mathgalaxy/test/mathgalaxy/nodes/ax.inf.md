# 无穷公理　`ax.inf`
无穷公理
layer 3 · 公理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=ax.inf)　·　[节点索引](../index.md)

存在一个**归纳集**，即含有空集且对后继运算 $x\mapsto x\cup\{x\}$ 封闭的集合。
$$\exists I\,(\emptyset\in I\ \wedge\ \forall x\in I,\ x\cup\{x\}\in I).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.union-inter`](../nodes/def.union-inter.md) 并集与交集：用到了定义 并集与交集　[proofs/dep.union-inter-ax-inf.md](../proofs/dep.union-inter-ax-inf.md)
- [`def.empty`](../nodes/def.empty.md) 空集 ∅：用到了定义 空集 ∅　[proofs/dep.empty-ax-inf.md](../proofs/dep.empty-ax-inf.md)

- …另有入边，续页见 [第 2 页](./ax.inf.2.md)

## 它能推出什么 / 谁在用它
- ⇒ [`thm.omega`](../nodes/thm.omega.md) 自然数集存在

refs: Andrew Marks, Set Theory (Updated January 31, 2026), §2, p.11, Infinity（纯隶属语言展开为自证）

> 说明见 `notes/ax.inf.md`

引用：`ax.inf`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
