# imp.urysohn · implication · draft translation

**Construct a function from normality.** Suppose $X$ is normal and $A,B$ are disjoint closed sets. By `prop.normal-shrink`, when a closed set $C$ lies in an open set $V$, there exists an open set $U$ satisfying $C\subseteq U\subseteq\overline U\subseteq V$. Use `thm.wellordering` to well-order the family of open sets and at each shrinking step select the first suitable $U$, uniquely determining each choice. Set $U_1=X\setminus B$. First shrink around $A$ inside $U_1$ to obtain $U_0$. Then, for each pair of adjacent indices $s<t$, shrink around $\overline{U_s}$ inside $U_t$ to obtain $U_{(s+t)/2}$. Repeat this construction at each stage. Thus in $[0,1]$, for every pair of dyadic rationals $s<t$, $\overline{U_s}\subseteq U_t$ 

> continued in proofs/imp.urysohn.en.3.md
