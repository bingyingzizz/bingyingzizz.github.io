# 有限生成模的标量扩张仍有限生成　`prop.fg-module-base-change`
有限生成模沿环同态标量扩张后仍有限生成
layer 18 · 命题 · 模的张量积与标量限制 · 同调代数
[在星图里打开](../#n=prop.fg-module-base-change)　·　[节点索引](../index.md)

所属主题 · [标量扩张](./def.scalar-extension.md)

设 $f:R\to S$ 是含幺环同态，把 $S$ 看成 $(S,R)$-双模（$s\cdot s_1\cdot r:=ss_1f(r)$）。若 $M$ 是有限生成左 $R$-模，则标量扩张 $S\otimes_RM$（左 $S$-模结构 $s\cdot(s_1\otimes m)=ss_1\otimes m$）是有限生成左 $S$-模。若 $m_1,\cdots,m_k$ 生成 $M$，则 $1\otimes m_1,\cdots,1\otimes m_k$ 生成 $S\otimes_RM$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.fg-module-base-change.2.md)

refs: Atiyah–Macdonald, Introduction to Commutative Algebra, Ch. 2；Stacks Project, Commutative Algebra, Lemma 14.2(1), tag 05G5（交换环版本；一般环按此处证明）, https://stacks.math.columbia.edu/tag/05G5

## 说明
这里不要求 $R,S$ 交换：左右模约定见 `def.scalar-extension`。

引用：`prop.fg-module-base-change`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
