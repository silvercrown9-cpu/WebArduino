using UnityEngine;
using UnityEditor;
using System.Collections.Generic;

namespace Visual2D.Editor
{
    public class Visual2DDesignerWindow : EditorWindow
    {
        private static Visual2DDesignerWindow window;
        
        // UI Elements
        private int selectedTab = 0;
        private string[] tabs = { "Designer", "Elements", "Settings", "Export" };
        
        // Designer state
        private GameObject selectedPrefab;
        private List<GameObject> availablePrefabs = new List<GameObject>();
        private Vector2 scrollPosition = Vector2.zero;
        
        // Grid settings
        private bool showGrid = true;
        private float gridSize = 1.0f;
        private Color gridColor = new Color(1f, 1f, 1f, 0.2f);
        
        // Current level management
        private string currentLevelName = "NewLevel";
        
        [MenuItem("Window/Visual 2D Designer")]
        public static void ShowWindow()
        {
            window = GetWindow<Visual2DDesignerWindow>("Visual 2D Designer");
            window.minSize = new Vector2(300, 400);
        }
        
        private void OnGUI()
        {
            // Title
            GUILayout.Label("Visual 2D Game Designer", EditorStyles.boldLabel);
            EditorGUILayout.Space();
            
            // Tabs
            selectedTab = GUILayout.Toolbar(selectedTab, tabs);
            EditorGUILayout.Space();
            
            scrollPosition = EditorGUILayout.BeginScrollView(scrollPosition);
            
            switch (selectedTab)
            {
                case 0: // Designer
                    DrawDesignerTab();
                    break;
                case 1: // Elements
                    DrawElementsTab();
                    break;
                case 2: // Settings
                    DrawSettingsTab();
                    break;
                case 3: // Export
                    DrawExportTab();
                    break;
            }
            
            EditorGUILayout.EndScrollView();
        }
        
        private void DrawDesignerTab()
        {
            EditorGUILayout.LabelField("Designer Tools", EditorStyles.boldLabel);
            
            // Level name
            currentLevelName = EditorGUILayout.TextField("Level Name", currentLevelName);
            
            // Prefab selection
            EditorGUILayout.LabelField("Object Placement", EditorStyles.boldLabel);
            if (availablePrefabs.Count > 0)
            {
                int prefabIndex = 0;
                if (selectedPrefab != null)
                {
                    prefabIndex = availablePrefabs.IndexOf(selectedPrefab);
                    if (prefabIndex < 0) prefabIndex = 0;
                }
                
                string[] prefabNames = new string[availablePrefabs.Count];
                for (int i = 0; i < availablePrefabs.Count; i++)
                {
                    prefabNames[i] = availablePrefabs[i] != null ? availablePrefabs[i].name : "Missing Prefab";
                }
                
                prefabIndex = EditorGUILayout.Popup("Select Prefab", prefabIndex, prefabNames);
                
                if (prefabIndex >= 0 && prefabIndex < availablePrefabs.Count)
                {
                    selectedPrefab = availablePrefabs[prefabIndex];
                }
                
                if (GUILayout.Button("Place Selected Object"))
                {
                    PlaceObjectAtCenter();
                }
                
                if (GUILayout.Button("Clear All Objects"))
                {
                    ClearAllObjects();
                }
            }
            else
            {
                EditorGUILayout.HelpBox("Add prefabs in the Elements tab to start designing.", MessageType.Info);
            }
            
            EditorGUILayout.Space();
            
            // Quick actions
            EditorGUILayout.LabelField("Quick Actions", EditorStyles.boldLabel);
            if (GUILayout.Button("Toggle Grid"))
            {
                showGrid = !showGrid;
                UpdateDesignerSettings();
            }
            
            if (GUILayout.Button("Snap All to Grid"))
            {
                SnapAllToGrid();
            }
        }
        
        private void DrawElementsTab()
        {
            EditorGUILayout.LabelField("Available Elements", EditorStyles.boldLabel);
            
            // Add prefab button
            EditorGUILayout.BeginHorizontal();
            if (GUILayout.Button("Add Prefab"))
            {
                string path = EditorUtility.OpenFilePanel("Select Prefab", "Assets", "prefab");
                if (!string.IsNullOrEmpty(path))
                {
                    path = "Assets" + path.Substring(Application.dataPath.Length);
                    GameObject prefab = AssetDatabase.LoadAssetAtPath<GameObject>(path);
                    if (prefab != null && !availablePrefabs.Contains(prefab))
                    {
                        availablePrefabs.Add(prefab);
                    }
                }
            }
            
            if (GUILayout.Button("Add from Selection"))
            {
                GameObject selectedGO = Selection.activeGameObject;
                if (selectedGO != null && !availablePrefabs.Contains(selectedGO))
                {
                    availablePrefabs.Add(selectedGO);
                }
            }
            EditorGUILayout.EndHorizontal();
            
            // Prefab list
            for (int i = availablePrefabs.Count - 1; i >= 0; i--)
            {
                EditorGUILayout.BeginHorizontal();
                
                if (availablePrefabs[i] != null)
                {
                    EditorGUILayout.ObjectField(availablePrefabs[i], typeof(GameObject), false);
                }
                else
                {
                    EditorGUILayout.LabelField("Missing Prefab");
                }
                
                if (GUILayout.Button("Remove", GUILayout.Width(60)))
                {
                    availablePrefabs.RemoveAt(i);
                }
                
                EditorGUILayout.EndHorizontal();
            }
        }
        
        private void DrawSettingsTab()
        {
            EditorGUILayout.LabelField("Grid Settings", EditorStyles.boldLabel);
            showGrid = EditorGUILayout.Toggle("Show Grid", showGrid);
            gridSize = EditorGUILayout.FloatField("Grid Size", gridSize);
            gridSize = Mathf.Max(0.1f, gridSize);
            gridColor = EditorGUILayout.ColorField("Grid Color", gridColor);
            
            if (GUILayout.Button("Apply Settings"))
            {
                UpdateDesignerSettings();
            }
            
            EditorGUILayout.Space();
            
            EditorGUILayout.LabelField("Designer Settings", EditorStyles.boldLabel);
            
            if (GUILayout.Button("Initialize Designer Manager"))
            {
                InitializeDesignerManager();
            }
            
            if (GUILayout.Button("Register All Elements"))
            {
                RegisterAllElements();
            }
        }
        
        private void DrawExportTab()
        {
            EditorGUILayout.LabelField("Export Options", EditorStyles.boldLabel);
            
            EditorGUILayout.TextField("Level Name", currentLevelName);
            
            if (GUILayout.Button("Export as JSON"))
            {
                ExportAsJSON();
            }
            
            if (GUILayout.Button("Export as Unity Scene"))
            {
                ExportAsScene();
            }
            
            if (GUILayout.Button("Generate Code"))
            {
                GenerateCode();
            }
            
            EditorGUILayout.Space();
            
            EditorGUILayout.LabelField("Import Options", EditorStyles.boldLabel);
            if (GUILayout.Button("Import from JSON"))
            {
                ImportFromJSON();
            }
        }
        
        private void PlaceObjectAtCenter()
        {
            if (selectedPrefab == null) return;
            
            // Find the main camera or use a default position
            Camera sceneCamera = SceneView.lastActiveSceneView != null ? 
                SceneView.lastActiveSceneView.camera : Camera.main;
            
            Vector3 position = sceneCamera != null ? 
                sceneCamera.transform.position + sceneCamera.transform.forward * 5 : 
                Vector3.zero;
                
            // Ensure it's in the 2D plane
            position.z = 0;
            
            // Snap to grid if enabled
            if (gridSize > 0)
            {
                position.x = Mathf.Round(position.x / gridSize) * gridSize;
                position.y = Mathf.Round(position.y / gridSize) * gridSize;
            }
            
            GameObject placedObject = PrefabUtility.InstantiatePrefab(selectedPrefab) as GameObject;
            placedObject.transform.position = position;
            placedObject.name = selectedPrefab.name;
            
            // Add Visual2DElement component if not already present
            if (placedObject.GetComponent<Visual2DElement>() == null)
            {
                placedObject.AddComponent<Visual2DElement>();
            }
            
            Undo.RegisterCreatedObjectUndo(placedObject, "Place Object");
            
            // Select the newly placed object
            Selection.activeGameObject = placedObject;
        }
        
        private void ClearAllObjects()
        {
            // Find all objects with Visual2DElement component
            Visual2DElement[] elements = FindObjectsOfType<Visual2DElement>();
            
            for (int i = elements.Length - 1; i >= 0; i--)
            {
                if (elements[i] != null)
                {
                    Undo.DestroyObjectImmediate(elements[i].gameObject);
                }
            }
        }
        
        private void SnapAllToGrid()
        {
            Visual2DElement[] elements = FindObjectsOfType<Visual2DElement>();
            
            foreach (Visual2DElement element in elements)
            {
                if (element != null && element.isSnappedToGrid)
                {
                    element.SnapToGrid(gridSize);
                }
            }
        }
        
        private void UpdateDesignerSettings()
        {
            // Find or create the Visual2DManager and update settings
            Visual2DManager manager = Object.FindObjectOfType<Visual2DManager>();
            if (manager != null)
            {
                manager.showDesignGizmos = showGrid;
                manager.gridSize = gridSize;
                manager.gridColor = gridColor;
            }
            else
            {
                // If no manager exists, create one
                GameObject managerGO = new GameObject("Visual2DManager");
                manager = managerGO.AddComponent<Visual2DManager>();
                manager.showDesignGizmos = showGrid;
                manager.gridSize = gridSize;
                manager.gridColor = gridColor;
            }
        }
        
        private void InitializeDesignerManager()
        {
            Visual2DManager manager = Object.FindObjectOfType<Visual2DManager>();
            if (manager == null)
            {
                GameObject managerGO = new GameObject("Visual2DManager");
                manager = managerGO.AddComponent<Visual2DManager>();
            }
            
            // Apply current settings
            manager.showDesignGizmos = showGrid;
            manager.gridSize = gridSize;
            manager.gridColor = gridColor;
        }
        
        private void RegisterAllElements()
        {
            Visual2DManager manager = Object.FindObjectOfType<Visual2DManager>();
            if (manager != null)
            {
                manager.RegisterAllElementsInScene();
            }
        }
        
        private void ExportAsJSON()
        {
            Debug.Log("Exporting level as JSON: " + currentLevelName);
            
            // In a real implementation, this would serialize all placed objects
            // and their properties to a JSON file
            EditorUtility.DisplayDialog("Export", "Level exported as JSON: " + currentLevelName, "OK");
        }
        
        private void ExportAsScene()
        {
            Debug.Log("Exporting as Unity Scene: " + currentLevelName);
            
            // In a real implementation, this would create a new scene
            // or save the current one with a new name
            EditorUtility.DisplayDialog("Export", "Level exported as Scene: " + currentLevelName, "OK");
        }
        
        private void GenerateCode()
        {
            Debug.Log("Generating code for level: " + currentLevelName);
            
            // In a real implementation, this would generate C# code
            // that recreates the scene
            EditorUtility.DisplayDialog("Code Generation", "Code generated for level: " + currentLevelName, "OK");
        }
        
        private void ImportFromJSON()
        {
            string path = EditorUtility.OpenFilePanel("Select JSON File", "", "json");
            if (!string.IsNullOrEmpty(path))
            {
                Debug.Log("Importing from JSON: " + path);
                
                // In a real implementation, this would deserialize
                // the JSON and recreate the scene
                EditorUtility.DisplayDialog("Import", "Level imported from: " + path, "OK");
            }
        }
    }
}