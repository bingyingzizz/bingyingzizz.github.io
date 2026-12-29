# imp.chaus-quotient-equiv · implication · draft translation

**(1) $\implies$ (2).** Suppose $\pi:S\to T$ is a quotient map (and hence surjective). By `prop.chaus-limits` the fiber product $S\times_TS=\{(s,s'):\pi s=\pi s'\}$ is compact Hausdorff, its projections $p_1,p_2:S\times_TS\rightrightarrows S$ are morphisms in $\mathbf{CHaus}$, and $\pi p_1=\pi p_2$. Let $g:S\to Z$ ($Z\in\mathbf{CHaus}$) satisfy $gp_1=gp_2$. Then $g$ is constant on the fibers of $\pi$, so a unique set map $\bar g:T\to Z$ satisfies $\bar g\pi=g$. Since $\pi$ is a quotient map, by `prop.quotient-continuity`, $\bar g$ is continuous. Thus $\pi$ is the coequalizer of $(p_1,p_2)$, that is, a regular epimorphism.

> continued in proofs/imp.chaus-quotient-equiv.en.3.md
