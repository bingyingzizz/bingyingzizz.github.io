# 先取拓扑不交并，再作 Stone–Čech 反射
`imp.coproduct-chaus` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `def.product` 积 / 余积 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.coproduct-chaus` 紧 Hausdorff 空间的余积

**自由分支。** 设 $S_a$ 以离散空间 $I_a$ 为基，令 $I=\bigsqcup_{a\in A}I_a$ 也带离散拓扑。各映射 $I_a\to S_a\to\beta X$ 拼成 $j:I\to\beta X$。以 $Z^I$ 记从 $I$ 到 $Z$ 的全体函数。余积的泛性质给出
$$\operatorname{Hom}_{\mathbf{CHaus}}(\beta X,Z)\cong\prod_{a\in A}\operatorname{Hom}_{\mathbf{CHaus}}(S_a,Z).$$
再由 `prop.free-chaus-universal`，把每个分支上的连续映射限制到它的基，得到
$$\prod_{a\in A}\operatorname{Hom}_{\mathbf{CHaus}}(S_a,Z)\cong\prod_{a\in A}Z^{I_a}\cong Z^I.$$
复合起来就是 $f\mapsto f\circ j$，所以每个函数 $I\to Z$ 都唯一地经 $j$ 延拓为

> 续见 proofs/imp.coproduct-chaus.6.md
