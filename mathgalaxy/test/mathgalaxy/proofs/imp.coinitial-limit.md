# 在反范畴中应用共尾函子的余锥双射
`imp.coinitial-limit` · 推出 · strong 边 · 根 `../`

`thm.cofinal-colimit` 共尾函子不改变余极限 + `def.coinitial-functor` 共始函子 + `def.cone` 锥 + `def.limit` 极限/余极限 → `thm.coinitial-limit` 共始函子不改变极限

按 `def.coinitial-functor`，$F^{\mathrm{op}}:J^{\mathrm{op}}\to I^{\mathrm{op}}$ 共尾。对图 $D^{\mathrm{op}}:I^{\mathrm{op}}\to\mathcal C^{\mathrm{op}}$ 应用 `thm.cofinal-colimit`。$\mathcal C^{\mathrm{op}}$ 中 $D^{\mathrm{op}}$ 上的余锥就是 $\mathcal C$ 中 $D$ 上的锥，$D^{\mathrm{op}}\circ F^{\mathrm{op}}=(D\circ F)^{\mathrm{op}}$，所以限制给出两类锥之间保持顶点且对顶点自然的双射。

具体地，给定 $D\circ F$ 上的锥 $g_j:N\to D(F(j))$。对 $i\in I$，任取 $F\downarrow i$ 的对象 $(j,f)$，它在 $D$ 上的唯一延拓为
$$p_i=D(f)\circ g_j:N\to D(i).$$
若 $u:(j,f)\to(j',f')$ 是 $F\downarrow i$ 中的态射，则 $D(f')g_{j'}=D(f')D(F(u))g_j=D(f)g_j$，故由连通性，$p_i$ 与选择无关。

> 续见 proofs/imp.coinitial-limit.2.md
