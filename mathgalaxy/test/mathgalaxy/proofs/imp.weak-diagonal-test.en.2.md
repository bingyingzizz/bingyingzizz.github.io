# imp.weak-diagonal-test · implication · draft translation

Conversely suppose that the diagonal is $k$-closed. Given continuous $a:S\to X$ with $S$ compact Hausdorff, for any compact Hausdorff probe $b:T\to X$, $S\times T$ is compact Hausdorff (Tychonoff's theorem and separation). Thus the pairs satisfying $a(s)=b(t)$ form a closed subset of $S\times T$. By `prop.compact-hausdorff-closed-map`, the projection $S\times T\to T$ is closed, so its image $b^{-1}(a(S))$ is closed. This shows that $a(S)$ is $k$-closed; if $X$ is compactly generated, by `prop.cg-equivalent-conditions` it is closed, so $X$ is weak Hausdorff.

For the second assertion, pull back the target diagonal along $(f,g):X\to Y\times Y$: composition of a probe with a continuous map remains a probe.

[Chinese original](./imp.weak-diagonal-test.md)
