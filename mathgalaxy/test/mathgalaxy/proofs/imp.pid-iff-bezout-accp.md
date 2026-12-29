# 主理想升链与有限生成理想
`imp.pid-iff-bezout-accp` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.bezout-domain` Bézout 整环 + `def.principal-ideal` 主理想 + `def.accp-domain` 主理想升链条件（ACCP） + `def.dependent-choice` 依赖选择原理 → `prop.pid-iff-bezout-accp` PID 的 Bézout 与主理想升链刻画

设 $R$ 是 PID。每个有限生成理想是主理想。对主理想升链取并集，它是理想，故等于某个 $(c)$；$c$ 落在链的某一项中，链从该项起稳定。

反之设两条件成立，$I$ 是理想。若 $I$ 不是主理想，则对任意 $(a)\subseteq I$ 可取 $b\in I\setminus(a)$。由 Bézout 性质 $(a,b)=(c)$，于是 $(a)\subset(c)\subseteq I$。从 $(0)$ 开始，在这些主理想上用依赖选择原理反复进行，得到主理想的严格无限升链，矛盾。

对任意理想升链，并集论证同样适用：并集是主理想，其生成元落在某一项中。 ∎
