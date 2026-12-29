# imp.topological-group-translations · implication · draft translation

def.topological-group + def.group + prop.product-continuity + prop.continuous-composition + def.homeomorphism + def.neighborhood-basis ⇒ prop.topological-group-translations

Fix a variable in multiplication, then obtain the inverse maps using inverse elements

**Continuity.** Consider the map $G\to G\times G$, $x\mapsto(g,x)$. Its coordinates are a constant map and the identity map, both continuous; hence by `prop.product-continuity` it is continuous. $L_g$ is its composition with multiplication $G\times G\to G$. By `prop.continuous-composition`, $L_g$ is continuous. Applying the same argument to $x\mapsto(x,g)$ gives continuity of $R_g$.

> continued in proofs/imp.topological-group-translations.en.2.md
