# imp.cech-properties · implication · draft translation

**1. (Left exactness).** For fixed $R$, $\operatorname{Hom}(R,-)$ preserves limits by `prop.representable-preserves-limits`. By `prop.filtered-exact`, filtered colimits in sets commute with finite limits. Thus $\widehat{H}$ preserves finite limits.

**2a. $\widehat{H}T$ is separated.** Suppose $[s],[t]\in\widehat{H}T(X)$ (taking common domain $R$) agree on every member of the covering sieve $U$, namely $f$. Let $W$ be the sieve of arrows in $R$ such that $s(h)=t(h)$, written $h$. For every $f\in U$, the restricted classes agree, i.e. agree on some covering sieve in $f^*R$, so $f^*W$ covers. By transitivity, $W$ covers, hence $[s]=[t]$.

> continued in proofs/imp.cech-properties.en.3.md
