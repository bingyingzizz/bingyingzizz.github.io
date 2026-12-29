# 验证后继与并集传递，再按有无最大元分类
`imp.ordinal-successor-limit` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `def.limit-ordinal` 后继序数与极限序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.ordinal-trichotomy` 序数可比 + `ax.union` 并集公理 + `ax.pair` 配对公理 → `prop.ordinal-successor-limit` 序数的后继、上确界与分类

**第 3 条。** 设 $\alpha=\beta+1$。$\alpha$ 的元素是 $\beta$ 以及 $\beta$ 的各个元素，所以 $\beta$ 是 $\alpha$ 的最大元，由 $\alpha$ 唯一确定。因此后继序数非零且有最大元，不是极限序数。反过来，设非零序数 $\alpha$ 有最大元 $\beta$。$\alpha$ 的每个元素属于 $\beta$ 或等于 $\beta$，故 $\alpha\subseteq\beta+1$。又 $\beta\in\alpha$，由传递性 $\beta\subseteq\alpha$，故 $\beta+1\subseteq\alpha$。于是 $\alpha=\beta+1$。其余的非零序数没有最大元，按定义是极限序数。

> 续见 proofs/imp.ordinal-successor-limit.4.md
