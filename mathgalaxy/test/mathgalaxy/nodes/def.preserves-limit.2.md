# 保极限的函子　`def.preserves-limit`　·　续页（第 2 页）
[在星图里打开](../#n=def.preserves-limit)　·　第 1 页 [nodes/def.preserves-limit.md](./def.preserves-limit.md)

## 陈述（续）
设 $F:\mathcal C\to\mathcal D$，$D:I\to\mathcal C$。假设 $D$ 有极限。若 $D$ 的每个极限锥 $(L,p_i)$ 都被送到 $F\circ D$ 的极限锥 $(F(L),F(p_i))$，就说 $F$ **保该极限**。特别地，像图的极限也随之存在。若两边的极限都已选定，等价条件是典范比较映射
$$F(\varprojlim D)\longrightarrow\varprojlim(F\circ D)$$
为同构。对偶地，假设 $D$ 有余极限，把极限锥换成余极限的结构余锥，就得到 $F$ **保余极限**的定义，此时比较映射为 $\varinjlim(F\circ D)\to F(\varinjlim D)$。

说 $F$ 保某一类极限，是指这类图中每个在 $\mathcal C$ 中有极限的图，其极限都被 $F$ 保持。余极限同理。

> 续见 [nodes/def.preserves-limit.3.md](./def.preserves-limit.3.md)
