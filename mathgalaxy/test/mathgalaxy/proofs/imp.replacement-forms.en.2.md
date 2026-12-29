# imp.replacement-forms · implication · draft translation

**Interpret each axiom.** For $a\in M$, write $a_E=\{d\in M:(d,a)\in E\}$. Fix the values of the parameters $p$, and use $\varphi(d,b)$ to mean that when $x,y$ are assigned $d,b$, respectively, the formula $\varphi$ is true. Write
$$\varphi[a]=\{b\in M:\exists d\in a_E,\ \varphi(d,b)\}.$$
The variables $A,B$ do not occur in $\varphi$, so by `lem.assignment-coincidence` assigning values to them does not affect the truth of $\varphi$. The variable $z$ also does not occur in $\varphi$; hence $z$ is freely substitutable for $y$, and $\varphi(x,z,p)$ is $\varphi[z/y]$. By `lem.semantic-substitution` it is true when $x,z$ are assigned $d,b$ if and only if $\varphi(d,b)$. Thus by the definition of 

> continued in proofs/imp.replacement-forms.en.3.md
