using UnityEngine;
using UnityEditor;
using System.Collections.Generic;

namespace Visual2D.Editor
{
    [CustomEditor(typeof(Visual2DGameDesigner))]
    public class Visual2DGameDesignerEditor : UnityEditor.Editor
    {
        private Visual2DGameDesigner designer;
        private int selectedTool = 0;
        private GameObject selectedPrefab;
        private List<GameObject> placedObjects = new List<GameObject>();
        
        private string[] tools = { "Select", "Place Objects", "Move", "Delete" };
        
        private void OnEnable()
        {
            designer = (Visual2DGameDesigner)target;
        }
        
        public override void OnInspectorGUI()
        {
            serializedObject.Update();
            
            EditorGUILayout.Space();
            EditorGUILayout.LabelField("Visual 2D Game Designer", EditorStyles.boldLabel);
            EditorGUILayout.Space();
            
            // Design mode toggle
            designer.isDesignMode = EditorGUILayout.Toggle("Design Mode", designer.isDesignMode);
            
            // Grid settings
            EditorGUILayout.Space();
            EditorGUILayout.LabelField("Grid Settings", EditorStyles.boldLabel);
            designer.showGrid = EditorGUILayout.Toggle("Show Grid", designer.showGrid);
            designer.gridSize = EditorGUILayout.FloatField("Grid Size", designer.gridSize);
            designer.gridColor = EditorGUILayout.ColorField("Grid Color", designer.gridColor);
            
            // Available prefabs
            EditorGUILayout.Space();
            EditorGUILayout.LabelField("Available Prefabs", EditorStyles.boldLabel);
            
            if (designer.availablePrefabs == null)
                designer.availablePrefabs = new GameObject[0];
                
            SerializedProperty prefabsProp = serializedObject.FindProperty("availablePrefabs");
            EditorGUILayout.PropertyField(prefabsProp, true);
            
            // Tool selection
            EditorGUILayout.Space();
            EditorGUILayout.LabelField("Designer Tools", EditorStyles.boldLabel);
            selectedTool = GUILayout.Toolbar(selectedTool, tools);
            
            // Tool-specific options
            switch (selectedTool)
            {
                case 1: // Place Objects
                    EditorGUILayout.Space();
                    EditorGUILayout.LabelField("Object Placement", EditorStyles.boldLabel);
                    
                    if (designer.availablePrefabs.Length > 0)
                    {
                        int prefabIndex = 0;
                        if (selectedPrefab != null)
                        {
                            prefabIndex = System.Array.IndexOf(designer.availablePrefabs, selectedPrefab);
                            if (prefabIndex < 0) prefabIndex = 0;
                        }
                        
                        prefabIndex = EditorGUILayout.Popup("Select Prefab", prefabIndex, GetPrefabNames());
                        
                        if (designer.availablePrefabs.Length > 0 && prefabIndex < designer.availablePrefabs.Length)
                        {
                            selectedPrefab = designer.availablePrefabs[prefabIndex];
                        }
                        
                        if (GUILayout.Button("Place Selected Object"))
                        {
                            PlaceObject();
                        }
                    }
                    else
                    {
                        EditorGUILayout.HelpBox("Add prefabs to the Available Prefabs array to start placing objects.", MessageType.Info);
                    }
                    break;
                    
                case 3: // Delete
                    if (GUILayout.Button("Clear All Placed Objects"))
                    {
                        ClearPlacedObjects();
                    }
                    break;
            }
            
            serializedObject.ApplyModifiedProperties();
        }
        
        private string[] GetPrefabNames()
        {
            if (designer.availablePrefabs == null) return new string[0];
            
            string[] names = new string[designer.availablePrefabs.Length];
            for (int i = 0; i < designer.availablePrefabs.Length; i++)
            {
                if (designer.availablePrefabs[i] != null)
                    names[i] = designer.availablePrefabs[i].name;
                else
                    names[i] = "Missing Prefab";
            }
            return names;
        }
        
        private void PlaceObject()
        {
            if (selectedPrefab == null) return;
            
            // Create object at mouse position in scene view
            Ray ray = HandleUtility.GUIPointToWorldRay(Event.current.mousePosition);
            RaycastHit2D hit = Physics2D.Raycast(Camera.current.ScreenToWorldPoint(Event.current.mousePosition), Vector2.zero);
            
            Vector3 position = Vector3.zero;
            if (hit.collider != null)
            {
                position = hit.point;
            }
            else
            {
                // Fallback to a reasonable position
                position = SceneView.lastActiveSceneView.pivot;
            }
            
            // Snap to grid
            position.x = Mathf.Round(position.x / designer.gridSize) * designer.gridSize;
            position.y = Mathf.Round(position.y / designer.gridSize) * designer.gridSize;
            position.z = 0; // Keep in 2D plane
            
            GameObject placedObject = PrefabUtility.InstantiatePrefab(selectedPrefab) as GameObject;
            placedObject.transform.position = position;
            placedObject.name = selectedPrefab.name;
            
            placedObjects.Add(placedObject);
            
            Undo.RegisterCreatedObjectUndo(placedObject, "Place Object");
        }
        
        private void ClearPlacedObjects()
        {
            if (placedObjects.Count > 0)
            {
                for (int i = placedObjects.Count - 1; i >= 0; i--)
                {
                    if (placedObjects[i] != null)
                    {
                        Undo.DestroyObjectImmediate(placedObjects[i]);
                    }
                }
                placedObjects.Clear();
            }
        }
        
        private void OnSceneGUI()
        {
            if (designer == null) return;
            
            // Draw grid in scene view
            if (designer.showGrid && designer.isDesignMode)
            {
                DrawSceneGrid();
            }
            
            // Handle object placement with keyboard shortcut
            Event e = Event.current;
            if (e.type == EventType.KeyDown && e.keyCode == KeyCode.G)
            {
                if (selectedTool == 1 && selectedPrefab != null)
                {
                    PlaceObject();
                    e.Use();
                }
            }
        }
        
        private void DrawSceneGrid()
        {
            Vector3 center = Vector3.zero; // Use scene center or designer's position
            Handles.color = designer.gridColor;
            
            float gridSize = designer.gridSize;
            
            // Draw vertical lines
            for (float x = -20; x <= 20; x += gridSize)
            {
                Handles.DrawLine(new Vector3(x, -20, 0), new Vector3(x, 20, 0));
            }
            
            // Draw horizontal lines
            for (float y = -20; y <= 20; y += gridSize)
            {
                Handles.DrawLine(new Vector3(-20, y, 0), new Vector3(20, y, 0));
            }
            
            Handles.color = Color.white;
        }
    }
}