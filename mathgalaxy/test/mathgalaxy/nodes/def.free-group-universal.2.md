# 自由群的泛性质　`def.free-group-universal`　·　续页（第 2 页）
[在星图里打开](../#n=def.free-group-universal)　·　第 1 页 [nodes/def.free-group-universal.md](./def.free-group-universal.md)

## 陈述（续）
设 $S$ 是集合，$\iota_S:S\to U(F(S))$ 把生成元送到单字母字，$U:\mathbf{Grp}\to\mathbf{Set}$ 为遗忘函子。对任意群 $G$ 和映射 $f:S\to U(G)$，存在唯一的群同态 $\widetilde f:F(S)\to G$ 使 $U(\widetilde f)\circ\iota_S=f$。

对集合映射 $a:S\to T$，令 $F(a)$ 为 $\iota_T\circ a$ 的延拓。这样得到的函子 $F$ 是 $U$ 的左伴随。具体地，限制映射
$$\operatorname{Hom}_{\mathbf{Grp}}(F(S),G)\longrightarrow\operatorname{Hom}_{\mathbf{Set}}(S,U(G)),\qquad h\longmapsto U(h)\circ\iota_S$$
是对 $S$ 反变、对 $G$ 协变的自然双射。

> 续见 [nodes/def.free-group-universal.3.md](./def.free-group-universal.3.md)
