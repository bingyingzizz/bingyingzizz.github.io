# imp.gleason · implication · draft translation

Conversely let $A$ be Stonean, with a continuous surjection $f:T\to S$ and continuous map $g:A\to S$. By `prop.chaus-limits` the pullback
$$E=A\times_S T=\{(a,t):g(a)=f(t)\}$$
is compact Hausdorff. As $f$ is surjective, projection $q:E\to A$ is surjective. By `prop.stonean-surjection-section` choose a continuous section $\sigma$. Put $h=\operatorname{pr}_T\sigma$, then $fh=gq\sigma=g$. This is precisely the lifting property of `def.projective-object`.

[Chinese original](./imp.gleason.md)
